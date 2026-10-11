# 08 — Operação, deploy e recuperação

## O problema operacional

O software atende usuários com perfis diferentes: clientes no celular, equipe de cozinha e responsáveis pela loja. A manutenção não pode exigir intervenções manuais de banco para tarefas comuns.

## Rotinas de negócio documentadas

- Confirmar e avançar pedidos com estados válidos.
- Atualizar disponibilidade de produtos e categorias.
- Ajustar zonas e condições de entrega conforme validação do estabelecimento.
- Operar sessões de mesa e impressão de pedidos.
- Preservar histórico de produtos, pedidos e alterações.

## Entrega técnica — visão conceitual

```mermaid
flowchart LR
    PR[Revisão de alteração] --> PREVIEW[Ambiente de preview]
    PREVIEW --> TEST[Testes e aceite]
    TEST --> MIG[Migrations versionadas]
    MIG --> PROD[Publicação controlada]
    PROD --> MON[Monitoramento e smoke]
    MON --> REC[Plano de correção ou rollback]
```

O runbook privado recomenda separar bancos de preview e produção e preferir migrations compatíveis e correções progressivas. Isso reduz o risco de testes afetarem pedidos reais.

## Incidentes típicos

| Sintoma | Pergunta de diagnóstico |
| --- | --- |
| Pedido duplicado | O mesmo identificador de intenção foi enviado novamente? |
| Total divergente | O servidor utilizou os preços vigentes e a modalidade correta? |
| Status travado | Houve tentativa de transição fora da máquina de estados? |
| Rastreamento indisponível | O contexto de acesso foi resolvido corretamente? |
| Estoque inconsistente | Existe evento operacional não concluído ou ajuste sem rastreio? |

**Princípio:** diagnosticar antes de editar dados em produção, priorizar caminhos de aplicação com autorização e histórico, e registrar a correção.

## Limitações

Este repositório público não inclui procedimentos executáveis de restore, identificadores de ambientes, nomes de serviços privados, dados de provedores, scripts internos ou credenciais.

[Voltar ao índice](../README.md)
