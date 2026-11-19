'use strict';
/* Composição original: O Cavaleiro da Meia-Noite. Não reproduz o tema televisivo. */
(() => {
  const STORAGE = 'zorro-audio-v1';
  const defaults = { volume: 0.35, music: true, effects: true };
  let settings = { ...defaults };
  try { const value = JSON.parse(localStorage.getItem(STORAGE)); if (value) settings = { volume: Number.isFinite(value.volume) ? Math.max(0, Math.min(1, value.volume)) : .35, music: typeof value.music === 'boolean' ? value.music : true, effects: typeof value.effects === 'boolean' ? value.effects : true }; } catch {}
  let context, master, musicBus, effectsBus, timer = null, active = false, suspendedByPage = false;
  let currentTrack = 'title', beat = 0, nextTime = 0;
  const voices = new Set();
  const tracks = {
    title: { bpm: 112, melody: [64,0,67,71,69,67,64,62,60,64,67,66,62,59,62,0], bass: [40,40,45,47], wave: 'triangle' },
    hacienda: { bpm: 90, melody: [60,64,67,0,69,67,64,62,65,69,72,69,67,64,62,0], bass: [48,45,41,43], wave: 'triangle' },
    taverna: { bpm: 126, melody: [67,64,60,64,69,65,60,65,71,67,62,67,72,71,69,67], bass: [48,41,43,48], wave: 'square' },
    night: { bpm: 100, melody: [57,0,64,0,60,59,57,0,56,0,62,0,59,56,52,0], bass: [45,41,40,40], wave: 'triangle' },
    duel: { bpm: 150, melody: [64,67,71,64,72,71,69,67,66,69,72,66,71,69,67,66], bass: [40,45,42,47], wave: 'square' },
    victory: { bpm: 118, melody: [60,64,67,72,71,67,69,72,74,72,71,67,69,71,72,0], bass: [48,43,45,48], wave: 'triangle' }
  };
  const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
  function persist() { try { localStorage.setItem(STORAGE, JSON.stringify(settings)); } catch {} }
  function create() {
    if (context) return;
    const Constructor = window.AudioContext || window.webkitAudioContext;
    if (!Constructor) throw new Error('Web Audio indisponível neste navegador.');
    context = new Constructor(); master = context.createGain(); master.gain.value = settings.volume;
    const compressor = context.createDynamicsCompressor(); compressor.threshold.value = -16; compressor.ratio.value = 5;
    musicBus = context.createGain(); effectsBus = context.createGain(); musicBus.gain.value = .55; effectsBus.gain.value = .8;
    musicBus.connect(master); effectsBus.connect(master); master.connect(compressor); compressor.connect(context.destination);
  }
  function note(frequency, when, duration, type, level, bus, endFrequency) {
    if (!context || voices.size > 80) return;
    const oscillator = context.createOscillator(), envelope = context.createGain();
    oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, when);
    if (endFrequency) oscillator.frequency.exponentialRampToValueAtTime(endFrequency, when + duration);
    envelope.gain.setValueAtTime(.0001, when); envelope.gain.exponentialRampToValueAtTime(Math.max(.0002, level), when + .008);
    envelope.gain.exponentialRampToValueAtTime(.0001, when + duration);
    oscillator.connect(envelope); envelope.connect(bus); voices.add(oscillator);
    oscillator.onended = () => { voices.delete(oscillator); oscillator.disconnect(); envelope.disconnect(); };
    oscillator.start(when); oscillator.stop(when + duration + .02);
  }
  function silence() { for (const voice of voices) { try { voice.stop(); } catch {} } voices.clear(); }
  function schedule() {
    if (!active || !settings.music || context.state !== 'running') return;
    const track = tracks[currentTrack], step = 60 / track.bpm / 2;
    if (nextTime < context.currentTime) nextTime = context.currentTime + .025;
    while (nextTime < context.currentTime + .12) {
      const pitch = track.melody[beat % track.melody.length];
      if (pitch) note(hz(pitch), nextTime, step * .78, track.wave, .1, musicBus);
      if (beat % 4 === 0) note(hz(track.bass[Math.floor(beat / 4) % track.bass.length]), nextTime, step * 2.8, 'triangle', .16, musicBus);
      if (currentTrack === 'duel' && beat % 2 === 0) note(95, nextTime, .075, 'triangle', .12, musicBus, 35);
      nextTime += step; beat++;
    }
  }
  function runTimer() { if (timer === null) timer = window.setInterval(schedule, 30); }
  function stopTimer() { if (timer !== null) window.clearInterval(timer); timer = null; }
  async function enable() { create(); await context.resume(); active = true; nextTime = context.currentTime + .04; runTimer(); syncUI(); return true; }
  async function disable() { active = false; suspendedByPage = false; stopTimer(); silence(); if (context && context.state !== 'closed') await context.suspend(); syncUI(); }
  function playMusic(name) { if (!Object.hasOwn(tracks, name)) name = 'night'; if (name === currentTrack) return; currentTrack = name; beat = 0; if (context) { silence(); nextTime = context.currentTime + .04; } }
  function effect(name) {
    if (!active || !settings.effects || !context || context.state !== 'running') return;
    const t = context.currentTime + .005;
    const sounds = {
      click: [[660,0,.04,'square',.04]], item: [[523,0,.08,'triangle',.12],[784,.08,.14,'triangle',.1]],
      door: [[90,0,.22,'sawtooth',.045,45]], whip: [[1200,0,.15,'sawtooth',.07,100]],
      sword: [[1800,0,.08,'square',.035,600],[2200,.035,.1,'triangle',.06]],
      correct: [[523,0,.1,'triangle',.12],[659,.09,.1,'triangle',.12],[784,.18,.2,'triangle',.1]],
      wrong: [[220,0,.12,'triangle',.12],[164,.12,.2,'triangle',.1]],
      horse: [[550,0,.14,'sawtooth',.035,800],[800,.14,.25,'sawtooth',.035,330]],
      secret: [[330,0,.15,'triangle',.09],[392,.13,.15,'triangle',.09],[494,.26,.15,'triangle',.09],[659,.39,.35,'triangle',.09]],
      win: [[523,0,.15,'triangle',.12],[659,.15,.15,'triangle',.12],[784,.3,.15,'triangle',.12],[1047,.45,.5,'triangle',.1]]
    };
    for (const [frequency, offset, duration, type, level, end] of sounds[name] || sounds.click) note(frequency,t+offset,duration,type,level,effectsBus,end);
  }
  function configure(values) {
    if (Number.isFinite(values.volume)) settings.volume = Math.max(0, Math.min(1, values.volume));
    if (typeof values.music === 'boolean') settings.music = values.music;
    if (typeof values.effects === 'boolean') settings.effects = values.effects;
    if (context) { master.gain.setTargetAtTime(settings.volume, context.currentTime, .025); silence(); nextTime = context.currentTime + .04; }
    persist(); syncUI();
  }
  function syncUI() {
    const button = document.getElementById('sound-button'); if (button) { button.textContent = active ? '♪ Desativar som' : '♪ Ativar som'; button.setAttribute('aria-pressed', String(active)); }
    const volume = document.getElementById('volume'); if (volume) volume.value = Math.round(settings.volume * 100);
    const music = document.getElementById('music-enabled'); if (music) music.checked = settings.music;
    const effects = document.getElementById('effects-enabled'); if (effects) effects.checked = settings.effects;
    const status = document.getElementById('audio-status'); if (status) status.textContent = active ? 'Som ativo · música original de aventura.' : 'Som desligado. Ative pelo botão no cabeçalho.';
  }
  window.ZorroAudio = Object.freeze({ enable, disable, playMusic, effect, configure, getState: () => ({ ...settings, active, track: currentTrack }), destroy: async () => { await disable(); if (context) await context.close(); context = null; } });
  document.addEventListener('visibilitychange', async () => {
    if (!context || !active) return;
    try { if (document.hidden) { suspendedByPage = true; stopTimer(); silence(); await context.suspend(); } else if (suspendedByPage) { suspendedByPage = false; await context.resume(); nextTime = context.currentTime + .04; runTimer(); } } catch { await disable(); }
  });
  function bind() {
    document.getElementById('sound-button')?.addEventListener('click', async () => { try { if (active) await disable(); else await enable(); } catch (error) { const status = document.getElementById('audio-status'); if (status) status.textContent = error.message; } });
    document.getElementById('volume')?.addEventListener('input', event => configure({ volume: Number(event.target.value) / 100 }));
    document.getElementById('music-enabled')?.addEventListener('change', event => configure({ music: event.target.checked }));
    document.getElementById('effects-enabled')?.addEventListener('change', event => configure({ effects: event.target.checked }));
    syncUI();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();
