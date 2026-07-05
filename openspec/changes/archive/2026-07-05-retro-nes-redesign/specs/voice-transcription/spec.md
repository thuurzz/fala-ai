## MODIFIED Requirements

### Requirement: Capture microphone input
O sistema DEVE solicitar permissão de microfone ao usuário antes de iniciar a gravação, suportando tanto o modo press-and-hold quanto o modo toggle.

#### Scenario: User grants microphone access in hold mode
- **WHEN** o usuário pressiona e segura o botão de gravação no modo HOLD
- **THEN** o sistema DEVE começar a capturar áudio do microfone e exibir um estado visual de gravação

#### Scenario: User grants microphone access in toggle mode
- **WHEN** o usuário clica no botão de gravação no modo TOGGLE
- **THEN** o sistema DEVE iniciar a captura de áudio e manter a gravação ativa até que o usuário clique novamente para parar