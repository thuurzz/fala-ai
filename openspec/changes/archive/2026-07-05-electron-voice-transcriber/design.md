## Context

O app precisa ser simples de usar, com baixa curva de aprendizado e foco em uma única ação principal: segurar um botão, falar, soltar e ver o texto aparecer. A experiência deve funcionar bem em desktop e não exigir configuração complexa.

## Goals / Non-Goals

**Goals:**
- Fornecer um fluxo de press-and-hold para gravar áudio.
- Transcrever o áudio com a API da OpenAI de forma confiável.
- Mostrar o texto na interface e copiá-lo automaticamente para a área de transferência.
- Manter a interface visual simples, compacta e com identidade retrô.

**Non-Goals:**
- Transcrição em tempo real contínua.
- Suporte a múltiplos usuários ou sincronização em nuvem.
- Funcionalidade offline sem conexão com a API.
- Configurações avançadas de processamento de áudio.

## Decisions

- O app será construído com Electron para entrega desktop simples e rápida, mantendo uma interface baseada em HTML, CSS e JavaScript.
- A transcrição usará a API da OpenAI para reduzir a complexidade de implementação e melhorar a qualidade do reconhecimento de fala.
- O fluxo de uso será baseado em uma única ação principal: pressionar e segurar um botão para gravar, soltar para finalizar e processar.
- O texto transcrito será copiado automaticamente para a área de transferência ao terminar a transcrição, com feedback visual claro para o usuário.
- A interface seguirá uma estética compacta, com destaque para um botão central grande e uma tela de texto com aparência de painel retrô inspirado em hardware de videogame.

## Risks / Trade-offs

- [Dependência de rede] → A transcrição depende da disponibilidade da API da OpenAI e de conexão com a internet.
- [Segurança da chave de API] → A chave deverá ser armazenada localmente em um formato seguro e não deve ser commitada no repositório.
- [Permissões de microfone] → O app precisará lidar corretamente com a negação de permissões do sistema operacional.
- [Qualidade do áudio] → Ruído ambiente pode reduzir a precisão da transcrição, então o app deverá mostrar mensagens claras em caso de falha.

## Migration Plan

- Não se aplica a uma primeira versão inicial.

## Open Questions

- A primeira versão usará uma configuração simples de chave de API local ou um fluxo de entrada manual no próprio app?
- A transcrição deve aceitar apenas áudio curto ou também gravações mais longas?
