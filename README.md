# Zorro — Duelos da Califórnia

[Jogar no Cloudflare Pages](https://zorro-los-angeles.pages.dev/)

Na tela inicial, escolha **História** e pressione **Jogar**. Zorro enfrenta Valverde na praça, Inés nos telhados e Santillán na fortaleza. Cada duelo exige duas vitórias. A próxima luta fica salva após cada duelo vencido. **Progresso** exporta ou importa a campanha.

## Controles

| Ação | Jogador 1 | Jogador 2 |
|---|---|---|
| Mover, pular e agachar | WASD | Setas |
| Rápido e forte | J e K | Vírgula e ponto |
| Defesa e especial | L e I | Barra e ponto e vírgula |
| Esquiva | U | Aspas |

Esc pausa. **Controles** permite alterar as teclas, a dificuldade, os volumes da trilha e dos efeitos e a intensidade visual. Em uma tela de toque, use o celular em paisagem e segure uma direção enquanto ataca com a outra mão. O modo **Treino** oferece a lista de golpes e quatro comportamentos para o alvo.

Defenda no instante do impacto para aparar. Se o ataque rápido acertar, pressione Forte para encadear o segundo golpe. O especial de Zorro gasta 50 de energia e abre a guarda com o chicote. No treino, o especial pode ser praticado desde o início.

## Rodar e publicar

Abra o index.html em um navegador moderno. O arquivo inclui os cenários e todo o código. Para servir por HTTP na pasta extraída, execute **python -m http.server 8000** e abra **http://localhost:8000**. Para publicar, envie o index.html para a raiz de um site estático. O projeto atual usa a branch main do GitHub e implantação pelo Cloudflare Pages.

## Código e testes

A fonte editável está em **Zorro-Duelos-da-California-fonte.zip**. Extraia o ZIP e execute **python pack.py** após editar. O empacotador usa a biblioteca padrão de Python 3.

- **template.html** organiza menus, HUD, controles de toque e layout responsivo.
- **combat-data.js** define o elenco, a história, os golpes e os atrasos de reação.
- **game.js** lê os comandos, resolve os duelos em passos fixos de 1/60 de segundo e cuida de áudio e salvamentos.
- **renderer.js** e **sprites.js** desenham os lutadores, as armas e os efeitos em Canvas 2D. A animação usa o estado do combate para sincronizar a arma e o instante de contato.
- **assets/** contém a capa e as três arenas originais em WebP. O áudio é sintetizado por Web Audio após interação do jogador.

Com Node.js, execute **node test.cjs** e **node test-fairness.cjs** para conferir as regras. Os testes de navegador usam Playwright e Chromium. Instale-os com **npm install --no-save playwright** e **npx playwright install chromium**, ou configure **CHROME_PATH** para apontar para o seu Chrome. Execute **node test-browser.cjs** para jogar a campanha pelo teclado e testar a revanche, e **node test-touch.cjs** para verificar multitoque em duas resoluções de paisagem.

O teste de configurações e transferência de progresso usa o mesmo navegador. Execute **node test-settings.cjs**.
