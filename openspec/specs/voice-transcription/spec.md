## Requirements

### Requirement: Capture microphone input

O sistema DEVE solicitar permissão de microfone ao usuário antes de iniciar a gravação, suportando tanto o modo press-and-hold quanto o modo toggle.

#### Scenario: User grants microphone access in hold mode

- **WHEN** o usuário pressiona e segura o botão de gravação no modo HOLD
- **THEN** o sistema DEVE começar a capturar áudio do microfone e exibir um estado visual de gravação

#### Scenario: User grants microphone access in toggle mode

- **WHEN** o usuário clica no botão de gravação no modo TOGGLE
- **THEN** o sistema DEVE iniciar a captura de áudio e manter a gravação ativa até que o usuário clique novamente para parar

### Requirement: Transcribe recorded audio

O sistema DEVE enviar o áudio gravado para a API de transcrição da OpenAI ao terminar a gravação.

#### Scenario: Audio is successfully transcribed

- **WHEN** a gravação termina e o áudio é enviado para a API
- **THEN** o sistema DEVE exibir o texto transcrito na área principal da interface

### Requirement: Copy transcript to clipboard

O sistema DEVE copiar automaticamente o texto transcrito para a área de transferência ao final do processamento.

#### Scenario: Transcript is available

- **WHEN** a transcrição é concluída com sucesso
- **THEN** o sistema DEVE copiar o texto para a área de transferência e informar visualmente que o conteúdo foi copiado

### Requirement: Handle transcription errors

O sistema DEVE informar ao usuário quando a gravação ou a transcrição falhar.

#### Scenario: Transcription fails

- **WHEN** a gravação não pode ser concluída ou a API retorna erro
- **THEN** o sistema DEVE mostrar uma mensagem de erro clara e permitir uma nova tentativa
