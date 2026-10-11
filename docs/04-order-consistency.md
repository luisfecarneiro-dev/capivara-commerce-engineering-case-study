# 04 — Pedidos: consistência, preço e idempotência

## Risco fundamental

O clique de **finalizar compra** pode ser enviado mais de uma vez por falha de conexão ou interação do usuário. Além disso, o preço no browser pode divergir do cadastro atual. Aceitar o payload como definitivo cria risco de cobrança incorreta e duplicações.

## Fluxo conceitual

```mermaid
flowchart TD
    REQ[Receber intenção de pedido] --> VALID[Validar sessão, dados e modalidade]
    VALID --> CALC[Buscar catálogo e recalcular valores]
    CALC --> STOCK{Disponibilidade válida?}
    STOCK -- Não --> FAIL[Retornar conflito ou indisponibilidade]
    STOCK -- Sim --> IDEMP[Verificar chave de idempotência]
    IDEMP --> EXISTS{Pedido já associado?}
    EXISTS -- Sim --> SAME[Retornar resultado consistente]
    EXISTS -- Não --> TX[Transação: pedido, itens e eventos]
    TX --> OK[Confirmar referência do pedido]
```

*Diagrama didático: não replica código ou nomes de entidades do banco real.*

## Propriedades desejadas e documentadas

- **Autoridade no backend:** variantes, adicionais, disponibilidade e entrega recalculados com dados atuais.
- **Idempotência:** repetição da mesma intenção deve levar a resultado estável, sem nova venda equivalente.
- **Atomicidade:** pedido e itens relacionados precisam persistir coerentemente.
- **Estados explícitos:** a cozinha não deve aceitar transições arbitrárias.
- **Histórico:** correções de catálogo não podem apagar pedidos antigos.

## Casos que um desenvolvedor precisa testar

| Cenário | Comportamento esperado |
| --- | --- |
| Usuário envia duas vezes o mesmo checkout | No máximo um pedido para a mesma intenção |
| Produto fica indisponível antes da confirmação | Rejeitar com mensagem explicativa |
| Valor no navegador é adulterado | Ignorar total fornecido pelo cliente |
| Frete muda antes do checkout | Aplicar regra vigente e explicitar divergência |
| Alteração de status inválida | Rejeitar e manter histórico intacto |
| Falha parcial no banco | Sem pedido incompleto visível como concluído |

Esses testes são **critérios de engenharia ilustrativos**; não são uma lista de resultados reexecutados neste repositório público.

## Aprendizado

Interfaces responsivas podem reduzir duplo clique, mas **não substituem unicidade e idempotência no servidor**. A confiabilidade precisa sobreviver a repetição, atraso e reordenação de requisições.

[Voltar ao índice](../README.md)
