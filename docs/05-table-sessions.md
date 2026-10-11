# 05 — Mesas por QR: estado, concorrência e segurança

## Modelo de problema

Um QR físico pode levar o cliente à experiência da mesa, mas não deve ser tratado como autorização ilimitada para qualquer operação. Existem pelo menos duas entidades conceituais: **mesa física** e **sessão de consumo**. A sessão é temporária e passa por mudanças de estado.

```mermaid
stateDiagram-v2
    [*] --> Disponivel
    Disponivel --> Aberta: reserva autorizada
    Aberta --> FechamentoSolicitado: solicitar conta
    FechamentoSolicitado --> Aberta: continuar permitido
    FechamentoSolicitado --> Encerrada: equipe conclui
    Aberta --> Encerrada: encerramento autorizado
    Encerrada --> Disponivel: mesa liberada
```

*Estados simplificados e traduzidos para fins didáticos; não representam o enum integral do produto.*

## Concorrência

Duas requisições de reserva para a mesma mesa podem chegar quase simultaneamente. Conferir apenas o estado na interface é insuficiente. A camada de persistência deve garantir um vencedor bem definido ou resposta de conflito.

## Contratos de autorização

- Identificadores públicos de sessão são **capacidades limitadas**, não autenticação de funcionário.
- A leitura para cliente só precisa expor informações essenciais.
- Alterações operacionais da cozinha exigem identidade e autorização independentes.
- Repetir “solicitar fechamento” não deve gerar alterações duplicadas.
- Sessões fechadas não devem aceitar mudanças não autorizadas.

## Problema de manutenção observado

Commits posteriores ao release registraram ajustes na **resolução de sessão de mesa** e na transformação de dados entre formatos de persistência e aplicação. Isso ilustra um problema recorrente em sistemas: uma regra correta pode falhar quando diferentes camadas interpretam o mesmo estado com formatos distintos.

**Lição:** contratos de serialização e testes de fluxo completo importam tanto quanto a máquina de estados.

[Voltar ao índice](../README.md)
