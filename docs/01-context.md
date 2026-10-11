# 01 — Contexto e requisitos

## Contexto de produto

O comércio de alimentação tem três experiências concorrentes: descoberta e compra pelo cliente, operação e atualização de pedidos pela equipe, e gerenciamento do catálogo pelo responsável. Uma boa tela de catálogo não resolve, por si só, consistência de preços, status e entrega.

## Perfis de uso (abstração pública)

| Perfil | Intenção | Regra relevante |
| --- | --- | --- |
| Cliente | Escolher produtos, variantes, modalidade de atendimento | Preço e disponibilidade confirmados no servidor |
| Cliente em mesa | Iniciar/continuar consumo e solicitar fechamento | Sessão tem estados e limites de acesso |
| Equipe de atendimento/cozinha | Processar pedidos e atualizar andamento | Transições válidas e trilha operacional |
| Gestor | Atualizar itens, imagens, funcionamento e entrega | Dados do negócio não devem exigir scripts de manutenção diária |

## Jornadas essenciais

1. Explorar cardápio → selecionar item e opções → carrinho → entrega/retirada → confirmação → acompanhar pedido.
2. Acessar experiência de mesa por QR → consultar reserva/disponibilidade → acrescentar pedidos → solicitar encerramento.
3. Equipe recebe novo pedido → confirma → prepara → marca pronto → conclui entrega/retirada/serviço.
4. Gestão atualiza produtos, categorias, variantes e disponibilidade sem interferir no histórico de pedidos já registrados.

## Não funcionais

- **Integridade:** valores calculados no backend; operações com escrita consistente.
- **Segurança:** autenticação operacional, contexto de loja, sessão, validação de entradas e limitação de requisições.
- **Operação:** uso mobile no salão e fora dele, impressão de pedidos e ferramentas de suporte.
- **Manutenibilidade:** casos de uso separados de componentes de UI e migrations versionadas.
- **Auditoria:** registrar alterações relevantes sem expor dados sensíveis nos logs públicos.

## Escopo e ressalvas

A documentação privada descreve funções de estoque, zonas de entrega, PWA e relatórios operacionais. Este estudo relata o **escopo documentado**, não garante implementação ou disponibilidade atual de cada recurso. Não contém comprovantes reais, métricas de vendas ou dados de clientes.

[Voltar ao índice](../README.md)
