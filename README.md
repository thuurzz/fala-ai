# Fala AI

Aplicativo desktop simples para ditado e transcrição usando a API da OpenAI (Whisper).

Pressione e segure o botão para gravar, solte para transcrever. O texto é exibido na tela e copiado automaticamente para a área de transferência.

![Fala AI](screenshot.png)

## Funcionalidades

- Gravação de áudio com press-and-hold
- Transcrição via API OpenAI Whisper
- Cópia automática para a área de transferência
- Armazenamento seguro da chave de API (keytar ou arquivo local)
- Interface compacta e minimalista

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- [npm](https://www.npmjs.com/) 9+
- Chave de API da [OpenAI](https://platform.openai.com/api-keys)

## Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/fala-ai.git
cd fala-ai

# Instale as dependências
npm install
```

## Configuração

A chave da API da OpenAI pode ser configurada de duas formas:

### Opção 1: Via interface do app (recomendado)

1. Inicie o app com `npm start`
2. Clique em **Adicionar chave** no rodapé
3. Cole sua chave `sk-...` e clique em **Salvar**

A chave será armazenada com segurança no seu sistema.

### Opção 2: Via variável de ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o .env e adicione sua chave
# OPENAI_API_KEY=sk-...
```

## Uso

```bash
# Iniciar em modo desenvolvimento
npm start
```

1. Pressione e segure o botão central para gravar
2. Fale o que deseja transcrever
3. Solte o botão para finalizar
4. O texto aparecerá na tela e será copiado automaticamente

## Empacotar e distribuir

### Build para Linux

```bash
# AppImage (executável portátil)
npm run dist

# Ou apenas empacotar (sem instalador)
npm run pack
```

Os arquivos gerados ficam na pasta `dist/`.

### Build para macOS

```bash
npx electron-builder --mac
```

### Build para Windows

```bash
npx electron-builder --win
```

### Configuração de build

As configurações de build estão no `package.json` na seção `"build"`. Consulte a [documentação do electron-builder](https://www.electron.build/) para mais opções.

## Estrutura do projeto

```
fala-ai/
├── main.js              # Processo principal do Electron
├── package.json         # Dependências e scripts
├── .env.example         # Exemplo de variáveis de ambiente
├── .gitignore
├── src/
│   ├── index.html       # Interface do app
│   ├── styles.css       # Estilos
│   ├── renderer.js      # Lógica da interface
│   └── preload.js       # Ponte segura entre main e renderer
└── openspec/            # Especificações e planejamento
    └── changes/
```

## Tecnologias

- [Electron](https://www.electronjs.org/) — Framework desktop
- [OpenAI API](https://platform.openai.com/docs/) — Transcrição Whisper
- [electron-builder](https://www.electron.build/) — Empacotamento e distribuição

## Licença

ISC
