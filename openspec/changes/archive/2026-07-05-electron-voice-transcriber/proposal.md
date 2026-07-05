## Why

Precisamos de um app Electron simples, leve e direto, para capturar áudio do microfone, transcrever o conteúdo com a API da OpenAI e copiar automaticamente o texto para a área de transferência ao fim da gravação. O objetivo é reduzir atrito para anotações rápidas, ditados curtos e uso em desktop sem complicação.

## What Changes

- Criar um app Electron com uma única janela e interface minimalista.
- Adicionar um botão de press-and-hold para iniciar e parar a gravação do microfone.
- Exibir o texto transcrito em uma área dedicada da interface.
- Copiar automaticamente o texto transcrito para a área de transferência quando a transcrição terminar.
- Aplicar um visual inspirado em hardware retrô e compacto, com estética semelhante a uma caixa de som de estilo 8bitdo.

## Capabilities

### New Capabilities
- voice-transcription: o app captura áudio do microfone, envia para a API de transcrição da OpenAI, exibe o resultado na tela e copia o texto para a área de transferência.

### Modified Capabilities
- None

## Impact

- Nova aplicação desktop Electron com janela única.
- Dependência de acesso ao microfone do dispositivo e de uma chave de API da OpenAI.
- Requisição de permissões de áudio no sistema operacional.
- Armazenamento local seguro da configuração da API, sem expor a chave no repositório.
