![Capivara Lanches · 07Dev](cover.png)

**Português** · [English](README.en.md) &nbsp; / &nbsp; [Luís Felipe Carneiro](https://github.com/luisfecarneiro-dev/luisfecarneiro-dev) · [07Dev](https://07devpagerp.com.br) · [Produto](https://capivaralanches.app.br)

# Dois cliques, quantos pedidos?

O restaurante precisa preparar o pedido uma vez, mesmo se a conexão cair depois do checkout. Desenhei o fluxo para reconhecer tentativas repetidas e recalcular os preços no servidor.

![A resposta do pedido 42 se perde. Ao repetir a mesma chave, o cliente recebe a referência 42.](flow-pt.gif)

[Ver sequência estática](flow-pt.png) · Ilustração com dados fictícios.

**Papel:** desenvolvimento full stack pela **07Dev**, da análise e modelagem de regras de negócio à interface responsiva, backend, integração com PostgreSQL, mecanismos de proteção, implantação e documentação operacional.

> O aceite de 26/08/2026 registrou 215 testes unitários e de contrato aprovados. A contagem vem do relatório interno daquela versão. Não houve nova execução da suíte privada neste estudo.

## Como funciona

### A resposta se perdeu depois da compra

O cliente tenta de novo com a mesma chave. Neste cenário o pedido já foi gravado. Devolver a mesma referência evita uma segunda venda.

```mermaid
sequenceDiagram
  participant C as Cliente
  participant A as Servidor
  participant B as Banco
  C->>A: Finalizar com chave K
  A->>A: Recalcular e validar
  A->>B: Gravar pedido e itens
  B-->>A: Pedido 42
  A--xC: Resposta perdida
  C->>A: Repetir com chave K
  A->>B: Consultar K
  B-->>A: Pedido 42
  A-->>C: Mesma referência
```

<details>
<summary><strong>Preço e disponibilidade</strong></summary>

O carrinho exibe uma estimativa. Na confirmação, o servidor consulta catálogo, adicionais e regras de entrega antes de aceitar a compra.

```mermaid
flowchart TD
  A["Itens e opções"] --> B["Consultar catálogo atual"]
  B --> C["Recalcular adicionais e frete"]
  C --> D{"Itens disponíveis?"}
  D -->|Sim| E["Verificar chave do pedido"]
  D -->|Não| F["Informar conflito"]
```

</details>

<details>
<summary><strong>Disputa pela mesma mesa</strong></summary>

Este é um cenário de validação. Duas leituras do QR podem partir de uma mesa livre. A persistência precisa impedir duas reservas incompatíveis.

```mermaid
sequenceDiagram
  participant A as Pessoa A
  participant M as Mesa
  participant B as Pessoa B
  A->>M: Pedir reserva
  B->>M: Pedir reserva
  M-->>A: Reserva aceita
  M-->>B: Conflito
  A->>M: Solicitar conta
  Note over A,M: Equipe conclui o fechamento
```

</details>

## Análise técnica completa

<details>
<summary>Contexto, arquitetura, decisões e evidências</summary>

### Resumo

**Capivara Lanches / Chalezinho do Capivara** é uma aplicação comercial de cardápio digital e gestão de pedidos desenvolvida para um estabelecimento de alimentação em Minas Gerais. A solução contempla catálogo, seleção de opções e adicionais, carrinho, pedidos para entrega e retirada, atendimento por mesa/QR, acompanhamento de pedidos e operações internas de cozinha e gestão.

**Papel:** desenvolvimento full stack pela **07Dev**, da análise e modelagem de regras de negócio à interface responsiva, backend, integração com PostgreSQL, mecanismos de proteção, implantação e documentação operacional.

**Tecnologias documentadas:** Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, PostgreSQL (Neon), Drizzle ORM, Zod, Vercel Blob/Sharp, Vitest e Playwright. A stack pode evoluir; trata-se de um retrato do repositório analisado.

**Estado da evidência:** o documento privado de aceite **v1.0.0 (26/08/2026)** registra validação de fluxos comerciais, implantação e **215 testes unitários/de contrato**. Commits posteriores documentam correções de isolamento de tracking, resolução de sessões de mesa e tratamento de erros de rate limit. **Não foi feita nova execução de CI, testes ou auditoria ao vivo para este estudo de caso.**

### Problema de engenharia

Um pedido não é apenas uma lista de produtos no navegador. Preços, adicionais, estoque, frete, disponibilidade e transições de status precisam ser consistentes mesmo se o cliente atualizar a página, repetir uma requisição, trocar de dispositivo ou enfrentar uma conexão instável. Para pedidos em mesa, duas pessoas podem tentar reservar a mesma sessão; na cozinha, alterações de estado devem ser rastreáveis.

O desenvolvimento priorizou **regras de negócio no servidor, idempotência, limites de acesso e recuperação operacional** — não somente a aparência do cardápio.

### Visão de arquitetura

```mermaid
flowchart TD
    CUSTOMER[Cliente: cardápio, carrinho, mesa e tracking] --> WEB[Next.js / React]
    STAFF[Equipe: pedidos, cozinha e catálogo] --> WEB
    WEB --> BOUNDARY[Validação e autorização do servidor]
    BOUNDARY --> USECASE[Casos de uso: pedidos, preços, mesas, estoque]
    USECASE --> DB[(PostgreSQL / Neon)]
    USECASE --> MEDIA[Armazenamento de imagens]
    USECASE --> EVENTS[Histórico de eventos e auditoria]
```

*Diagrama conceitual, sem topologia interna, segredos, endpoints protegidos ou dados reais.*

### Três decisões de engenharia

1. **O servidor decide o preço.** Subtotal, adicionais, taxas e disponibilidade são validados novamente durante o checkout. O total enviado pelo navegador não é uma fonte confiável.
2. **Pedidos têm proteção contra duplicação.** O contrato documenta uso de chave de idempotência e gravação transacional. Uma tentativa repetida não deve criar várias vendas equivalentes.
3. **Operações de mesa são modeladas como estados.** Sessões vinculadas a QR usam identificadores não triviais e transições explícitas; disputas de reserva e tentativas inválidas exigem respostas coerentes.

Veja os documentos sobre [confiabilidade de pedidos](docs/04-order-consistency.md), [mesas e QR](docs/05-table-sessions.md) e [decisões arquiteturais](docs/03-decisions.md).

### Evidências e limites

| Evidência no repositório privado | Interpretação responsável |
| --- | --- |
| Documento de aceite datado de 26/08/2026 | Registro interno de fechamento da versão 1.0, não nova certificação independente |
| 215 testes unitários/de contrato aprovados no aceite | Número **histórico reportado**, não reexecutado neste repositório |
| Validação de segurança e matriz de endpoints descritas | Controles documentados; este estudo não comprova sua eficácia atual em produção |
| Correções posteriores de tracking/RLS e sessões de mesa | Mostram investigação e manutenção pós-release; não implicam ausência de outros bugs |

Não são divulgados números de vendas, conversão, disponibilidade, receitas ou impacto financeiro, pois não foram verificados para esta publicação.

</details>

## Navegue pelo estudo de caso

| Documento | Competência evidenciada |
| --- | --- |
| [01 · Contexto](docs/01-context.md) | Requisitos e escopo de produto |
| [02 · Arquitetura](docs/02-architecture.md) | Limites de módulos, fluxo de dados |
| [03 · Decisões](docs/03-decisions.md) | Trade-offs e arquitetura orientada a domínio |
| [04 · Consistência dos pedidos](docs/04-order-consistency.md) | Transações, idempotência e preços confiáveis |
| [05 · Mesas e QR](docs/05-table-sessions.md) | Estados, concorrência e acesso por capacidade |
| [06 · Segurança](docs/06-security.md) | Autorização, privacidade e confiança zero no cliente |
| [07 · Qualidade e release](docs/07-quality-release.md) | Testes, evidências e limites de validação |
| [08 · Operação](docs/08-operations.md) | Deploy, recuperação e suporte |
| [09 · Aprendizados](docs/09-lessons-learned.md) | Debugging real e evolução contínua |
| [10 · Guia para entrevista](docs/10-recruiter-walkthrough.md) | Como discutir decisões técnicas |
| [11 · Proveniência](docs/11-evidence-index.md) | Fontes e classificação das alegações |

## Limites de divulgação

Este estudo **não** disponibiliza código executável do sistema comercial, credenciais, infraestrutura privada, ativos visuais do cliente, dados pessoais, dumps, detalhes de autenticação operacional, contratos ou configurações de produção. Os diagramas são simplificados. Códigos ilustrativos, se houver, não são extraídos do produto.

A marca é citada apenas para identificar o projeto e seu endereço público; imagens, depoimentos e métricas comerciais dependeriam de autorização específica do estabelecimento.

Demonstração independente em memória com dados fictícios. Execute com Node.js 24.

```sh
node --test demo.test.mjs
```

---

**Luís Felipe Guimarães Isaías Carneiro** · [07Dev](https://07devpagerp.com.br) · [Autoria e uso](NOTICE.md)

Outros estudos · [NexoLumi CRM](https://github.com/luisfecarneiro-dev/nexolumi-engineering-study-case) · [Take Burguer & João Gastrobar](https://github.com/luisfecarneiro-dev/take-joao-case-study) · [Glamour Acessórios](https://github.com/luisfecarneiro-dev/glamour-acessorios-case-study) · [Olhar Sem Barreiras](https://github.com/luisfecarneiro-dev/olhar-sem-barreiras-case-study)
