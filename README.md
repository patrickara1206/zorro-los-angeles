# The Secret of Los Angeles: A Zorro Adventure

Aventura Web independente em português, inspirada no cenário da série Zorro de 1957. Adaptação livre e compacta; não recria individualmente todos os episódios.

## Jogar

Abra `index.html` com todos os arquivos na mesma pasta ou publique a raiz no Cloudflare Pages. Não requer instalação de dependências nem comando de compilação.

- Oito missões principais em três atos, com 24 objetivos.
- Três missões opcionais com sete etapas extras.
- Exploração em Canvas, caminhada, diálogos e retratos ilustrados.
- Nove verbos, inventário, troca de identidade e mapa.
- Duelos de insultos com 12 pares de réplicas originais.
- Música sintetizada original e salvamento no navegador.

## Controles

Clique ou toque no chão para caminhar. Escolha um verbo e depois o alvo. Para usar ou dar algo, escolha o verbo, selecione o item e depois o alvo. Os botões abaixo do cenário também permitem interagir sem usar o Canvas. Bernardo indica a próxima ação; o diário reúne provas, réplicas e missões opcionais.

Use o traje da caverna para alternar Diego/Zorro. Pegue a espada e o chicote na caverna. Converse com Garcia, Reyes, Rodolfo ou Ricardo para aprender ao menos três réplicas antes dos duelos.

## Cloudflare Pages

Importe este repositório, selecione a branch `main`, preset `None`, comando `exit 0` e diretório de saída `.`. Não são necessárias variáveis de ambiente. Com a integração Git, cada push em `main` inicia um deploy de produção.

## Arquivos

`index.html`, `style.css`, `audio.js`, `story_data.js`, `visual.js` e `engine.js`. Sem bibliotecas externas. O salvamento fica no `localStorage` e é separado por navegador e origem.

## Validação e limites

Testes automatizados em DOM/Canvas simulados percorreram os 24 objetivos, os três duelos, a caminhada, as três missões opcionais, os sete puzzles extras, a restauração do save e a derrota sem perda de progresso. Não equivalem a uma avaliação em aparelhos físicos. Arte procedural 2D ilustrada, sem modelos fotorealistas ou dublagem.

Projeto de fã, sem afiliação com Disney ou Lucasfilm. Diálogos, arte procedural e música desta implementação são originais; a música não reproduz o tema televisivo.
