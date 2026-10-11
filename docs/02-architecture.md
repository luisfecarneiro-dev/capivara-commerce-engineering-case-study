# 02 — Arquitetura e limites de responsabilidade

## Visão geral

O projeto usa **Next.js com App Router** para experiência web e endpoints, **TypeScript** para contratos de dados, módulos de domínio para regras de negócio e **PostgreSQL/Neon** como persistência principal. O **Drizzle ORM** representa consultas e migrations; **Zod** valida entradas externas. Imagens passam por processamento antes de armazenamento especializado.

```mermaid
flowchart LR
    BROWSER[Browser / PWA] --> HTTP[HTTP application boundary]
    HTTP --> AUTH[Identity, store scope and validation]
    AUTH --> U[Domain use cases]
    U --> P[Pricing and order rules]
    U --> T[Table lifecycle]
    U --> I[Catalog and inventory]
    U --> DB[(PostgreSQL)]
    U --> IMG[Image processing and storage]
```

### Separação lógica

- **Apresentação:** cardápio público, carrinho, consulta de acompanhamento e interfaces de trabalho.
- **Fronteira HTTP:** parâmetros, validação, proteção de requisição, tratamento de erros e vínculo com contexto autenticado.
- **Aplicação:** casos de uso explícitos (criar pedido, alterar status, registrar consumo em mesa, atualizar catálogo).
- **Domínio:** precificação, disponibilidade, regras de transição e idempotência.
- **Infraestrutura:** Drizzle/PostgreSQL, armazenamento de imagens, deploy e logs.

Essa é uma **interpretação de alto nível** baseada em estrutura/documentação de projeto, não um diagrama literal de classes.

## Fluxo do pedido

```mermaid
sequenceDiagram
    participant C as Cliente
    participant S as Servidor
    participant D as Regras de domínio
    participant P as PostgreSQL
    C->>S: Confirmar carrinho e modalidade
    S->>S: Validar entrada e limites de acesso
    S->>D: Recalcular preço, frete e disponibilidade
    D-->>S: Total autorizado e regras satisfeitas
    S->>P: Persistir pedido de modo transacional e idempotente
    P-->>S: Pedido existente ou recém-criado
    S-->>C: Confirmação e referência de acompanhamento
```

O pedido persistido pode ser apresentado em rotinas da cozinha e na consulta de status sem expor acesso administrativo ao cliente.

## Decisões importantes

**Banco relacional:** pedidos, itens, variações, sessões e eventos precisam de relações fortes e regras transacionais. PostgreSQL é apropriado para integridade referencial e concorrência.

**Backend como autoridade:** o navegador pode estar desatualizado ou adulterado; por isso o preço não pode ser uma simples variável de formulário.

**Separação de ambientes:** documentação de implantação recomenda bases de preview independentes e migrations versionadas. Trata-se de processo descrito, não de verificação permanente da configuração atual.

## O que este desenho não mostra

Políticas SQL reais, nomes de tabelas sensíveis, endpoints operacionais protegidos, credenciais, IDs de provedores, detalhes dos ambientes e estrutura comercial do cliente.

[Voltar ao índice](../README.md)
