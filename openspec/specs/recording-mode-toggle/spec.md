## Requirements

### Requirement: Toggle between recording modes

O sistema DEVE permitir que o usuário alterne entre dois modos de gravação através de um switch físico na interface.

#### Scenario: User switches to toggle mode

- **WHEN** o usuário aciona o switch para a posição "TOGGLE"
- **THEN** o sistema DEVE mudar o comportamento do botão de gravação para alternar entre iniciar e parar a cada clique

#### Scenario: User switches to hold mode

- **WHEN** o usuário aciona o switch para a posição "HOLD"
- **THEN** o sistema DEVE mudar o comportamento do botão de gravação para press-and-hold (segurar para gravar, soltar para parar)

### Requirement: Visual feedback for recording mode

O sistema DEVE exibir visualmente qual modo de gravação está ativo.

#### Scenario: Toggle mode is active

- **WHEN** o modo toggle está selecionado
- **THEN** o switch DEVE mostrar o label "TOGGLE" destacado e o botão de gravação DEVE indicar comportamento de alternância

#### Scenario: Hold mode is active

- **WHEN** o modo hold está selecionado
- **THEN** o switch DEVE mostrar o label "HOLD" destacado e o botão de gravação DEVE indicar comportamento de press-and-hold
