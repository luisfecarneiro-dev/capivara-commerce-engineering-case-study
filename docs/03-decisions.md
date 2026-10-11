# 03 — Architecture Decision Records (ADRs)

> ADRs resumidos e reescritos para divulgação pública. Eles descrevem decisões documentadas e seus trade-offs, não copiam ADRs internos ou códigos comerciais.

## ADR-001 — Total do checkout calculado no servidor

**Contexto:** preço de produto, variante, adicional, frete e disponibilidade podem mudar depois que o carrinho foi montado.

**Decisão:** confirmar a versão do catálogo e recalcular preços na fronteira de checkout com dados confiáveis. A entrada do navegador é uma intenção de compra, não um comprovante de valor.

**Consequência:** validação adicional e tratamento explícito de alterações de preço. Em troca, evita a aceitação de totais adulterados e reduz inconsistência.

## ADR-002 — Criar pedidos de forma transacional e idempotente

**Contexto:** duplo clique, timeout, retry do cliente ou proxy podem repetir requisições.

**Decisão:** associar a intenção a uma chave de idempotência e agrupar escritas relacionadas em operação transacional.

**Consequência:** é preciso definir unicidade, escopo, expiração e tratamento de colisão/reutilização indevida; um simples debounce visual não seria suficiente.

## ADR-003 — Mesas por sessão e estado explícito

**Contexto:** duas pessoas podem tentar reservar a mesma mesa; QR físico permanece no local e não deve, sozinho, liberar operações irrestritas.

**Decisão:** separar identidade da mesa e identidade da sessão de consumo, usar referências não triviais e transições de estado verificadas no servidor.

**Consequência:** aumenta o número de estados e cenários de teste, mas facilita bloqueio de conflitos, encerramento e retomada permitida.

## ADR-004 — Dados de operação preservam histórico

**Contexto:** renomear categoria, alterar variante ou arquivar produto não pode reescrever um pedido antigo.

**Decisão:** preservar snapshots comerciais e preferir arquivamento/estado quando o histórico precisa permanecer íntegro.

**Consequência:** relacionamentos e compatibilidade de migrations são mais complexos, mas rastreabilidade melhora.

## ADR-005 — Controle de acesso na fronteira e no banco

**Contexto:** IDs recebidos por HTTP não podem determinar sozinhos qual pedido ou loja será acessado.

**Decisão:** amarrar consultas a contexto validado e usar restrições de dados como camada adicional. Tracking público tem permissões distintas de edição interna.

**Consequência:** implementação mais trabalhosa de consultas e contexto, com atenção especial a casos de tracking/RLS.

## ADR-006 — Release por evidências e rollback planejado

**Contexto:** uma UI que funciona localmente não prova que o fluxo real está correto em produção.

**Decisão:** combinar análise estática, testes, E2E, checklist operacional, migrations e plano de recuperação. Diferenciar testes automatizados de aceite humano.

**Consequência:** maior custo no fechamento, redução de mudanças sem rastreabilidade.

[Voltar ao índice](../README.md)
