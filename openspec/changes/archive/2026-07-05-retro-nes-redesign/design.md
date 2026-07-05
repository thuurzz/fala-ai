## Context

O app Fala AI atualmente usa um tema dark genérico com bordas arredondadas e paleta azul/esverdeada. O objetivo é adotar integralmente o Style Guide 8BitDo/NES, que define cores, tipografia, sombras e formas inspiradas no console NES e no alto-falante 8BitDo Cube 2. Além disso, será adicionado um toggle para alternar entre dois modos de gravação.

## Goals / Non-Goals

**Goals:**
- Aplicar a paleta de cores retrô NES em todos os componentes.
- Usar bordas retas (0px) ou no máximo 2px em toda a interface.
- Usar sombras duras (`box-shadow: 4px 4px 0px #141414`) em vez de sombras suaves.
- Substituir o botão de gravação circular por um retangular com quinas vivas.
- Adicionar um toggle switch físico/retrô para alternar entre modos de gravação.
- Adicionar elementos decorativos (grades de alto-falante vermelhas).
- Usar `Press Start 2P` para títulos e `Inter` para corpo de texto.

**Non-Goals:**
- Alterar a lógica de transcrição ou armazenamento de chave.
- Adicionar novos modos de gravação além de press-and-hold e toggle.
- Implementar tema claro (manter apenas dark mode).
- Usar Tailwind CSS (manter CSS puro para simplicidade).

## Decisions

- **CSS puro com design tokens**: Usaremos variáveis CSS (`:root`) para definir a paleta, sem dependência de Tailwind. O style guide fornecido serve como referência de cores e conceitos, adaptados para CSS vanilla.
- **Toggle switch como chave física**: O toggle será implementado como um switch visual que lembra uma chave liga/desliga retrô (estilo NES), com dois estados claramente visíveis e labels "HOLD" e "TOGGLE".
- **Botão de gravação retangular**: Seguindo o style guide puro, o botão será retangular com `border-radius: 0`, usando a cor primária `#AE2B2F` com texto claro.
- **Grades de alto-falante como elementos decorativos**: Dois círculos vermelhos com gradiente radial simulando as grades do cubo 8BitDo, posicionados acima do botão de gravação.
- **Fontes via Google Fonts**: `Press Start 2P` e `Inter` serão carregadas via CDN no `<head>` do HTML.

## Risks / Trade-offs

- [Botão retangular pode parecer menos intuitivo para "segurar"] → O label "SEGURAR PARA FALAR" e o feedback visual de pressionado compensam. O modo toggle oferece alternativa.
- [Press Start 2P é uma fonte pesada para corpo de texto] → Usaremos apenas em títulos e labels curtos. Corpo de texto usará Inter.
- [Sombras duras podem parecer datadas] → É intencional — o estilo retrô é o objetivo declarado.