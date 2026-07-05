### 🤖 [INÍCIO DO CONTEXTO PARA O AGENTE DE DESENVOLVIMENTO] 🤖

**Objetivo:** Você é um agente desenvolvedor frontend. Sua tarefa é criar a interface de um aplicativo utilizando o seguinte Style Guide, que é inspirado no design retrô do console NES (tema do alto-falante 8BitDo Cube 2).

#### 1. Paleta de Cores (Design Tokens)

As cores exatas extraídas do produto físico, que devem ser estritamente seguidas:

* **Brand Primary (Vermelho Retro):** `#AE2B2F`
* *Uso:* Botões de ação principais (Call to Action), ícones de destaque, badges e indicadores de status "ativo". Representa a grade do alto-falante.


* **Brand Surface (Cinza Claro Quente):** `#E2E1DD`
* *Uso:* Cor de fundo de cartões (cards), modais e painéis secundários em modo claro. Representa o corpo principal do cubo.


* **Brand Background (Cinza Escuro/Chumbo):** `#2A2A2E`
* *Uso:* Cor de fundo principal do aplicativo (modo escuro), cabeçalhos (headers), rodapés ou barras de navegação. Representa a base e o topo do dispositivo.


* **Brand Black (Preto Absoluto):** `#141414`
* *Uso:* D-pads, botões secundários escuros, sombras profundas e tipografia de alto contraste em fundos claros. Representa os botões direcionais.


* **Brand Accent/Text Light:** `#F5F6F8`
* *Uso:* Texto principal sobre fundos escuros, ícones em botões primários.



#### 2. Mapeamento Semântico de UI

**Tema Claro (Light Mode):**

* `Background`: `#F5F6F8` (Off-white)
* `Surface`: `#E2E1DD` (Cinza NES)
* `Text Primary`: `#141414` (Preto)
* `Text Secondary`: `#2A2A2E` (Chumbo)
* `Button Primary`: `#AE2B2F` (Texto: `#F5F6F8`)
* `Border`: `#2A2A2E` (Bordas duras, estilo retrô/brutalista leve)

**Tema Escuro (Dark Mode):**

* `Background`: `#141414` (Preto)
* `Surface`: `#2A2A2E` (Chumbo)
* `Text Primary`: `#F5F6F8` (Branco/Cinza claro)
* `Text Secondary`: `#E2E1DD` (Cinza NES)
* `Button Primary`: `#AE2B2F` (Texto: `#F5F6F8`)
* `Border`: `#E2E1DD` (com baixa opacidade)

#### 3. Tipografia e Estilo de Componentes (Sugestão de Implementação)

* **Fontes:** Para manter a consistência com o tema 8BitDo/NES, utilize uma fonte sem serifa geométrica e limpa para leitura (ex: `Inter`, `Roboto` ou `Helvetica Neue`), e uma fonte pixelada ou blocada apenas para títulos ou acentos (ex: `Press Start 2P` ou `VT323`).
* **Bordas (Border-Radius):** O produto é um cubo perfeito com quinas vivas. Utilize `border-radius: 0px` (quinas secas) ou no máximo `2px` para suavização imperceptível. Não utilize botões altamente arredondados (pill-shape).
* **Sombras (Elevation):** Evite sombras difusas modernas (soft drop-shadows). Prefira sombras duras e sólidas (ex: `box-shadow: 4px 4px 0px #141414`) para simular a fisicalidade dos botões direcionais e o design retrô.

#### 4. Configuração Tailwind (Para injeção direta no código)

Utilize este objeto de configuração no `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        retro: {
          red: '#AE2B2F',
          surface: '#E2E1DD',
          dark: '#2A2A2E',
          black: '#141414',
          light: '#F5F6F8',
        }
      },
      boxShadow: {
        'retro-hard': '4px 4px 0px rgba(20, 20, 20, 1)',
        'retro-hard-sm': '2px 2px 0px rgba(20, 20, 20, 1)',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        sans: ['Inter', 'sans-serif'],
      }
    }
  }
}

```

---

### 🤖 [FIM DO CONTEXTO PARA O AGENTE] 🤖