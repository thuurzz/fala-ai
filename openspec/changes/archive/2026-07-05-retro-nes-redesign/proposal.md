## Why

A interface atual usa um tema dark genérico com bordas arredondadas, sombras suaves e paleta azul/esverdeada que não comunica a identidade visual desejada. O produto de referência (caixa de som 8BitDo Cube 2) tem uma linguagem visual forte — retrô NES, cores sólidas, quinas vivas e sombras duras — que queremos adotar integralmente. Além disso, o fluxo de gravação atual só suporta press-and-hold, limitando usos em que o usuário prefere alternar (toggle) a gravação.

## What Changes

- **BREAKING**: Substituição completa da paleta de cores, tipografia e sistema de design visual por um tema retrô NES puro (Style Guide 8BitDo).
- Substituição de todos os border-radius por 0px ou no máximo 2px.
- Substituição de sombras suaves por sombras duras retrô (`box-shadow: 4px 4px 0px #141414`).
- Botão de gravação passa de circular para retangular com quinas vivas.
- Adição de um toggle switch físico/retrô para alternar entre modo "Press-and-Hold" e "Toggle" (aperta para ligar, aperta de novo para desligar).
- Adição de elementos decorativos inspirados no cubo 8BitDo (grades de alto-falante vermelhas).
- Fonte `Press Start 2P` para títulos e `Inter` para corpo de texto.

## Capabilities

### New Capabilities
- `recording-mode-toggle`: o usuário pode alternar entre dois modos de gravação — press-and-hold (segurar para gravar) e toggle (aperta para iniciar, aperta de novo para parar) — através de um switch físico retrô na interface.

### Modified Capabilities
- `voice-transcription`: a interface visual da capability existente é completamente reformulada para seguir o Style Guide 8BitDo/NES. As funcionalidades de captura, transcrição e cópia permanecem as mesmas, mas todos os componentes visuais (botões, painéis, cores, tipografia, sombras) são alterados.

## Impact

- `src/styles.css`: reescrita completa com novos design tokens e classes.
- `src/index.html`: reestruturação dos componentes visuais (botão retangular, toggle switch, elementos decorativos).
- `src/renderer.js`: adição da lógica de toggle de modo de gravação.
- `main.js`: sem alterações (a lógica de transcrição permanece a mesma).
- `style-8bitdo.md`: documento de referência do style guide (já existe no projeto).