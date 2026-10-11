# Capivara Lanches — Estudo de Caso de Engenharia de Software

**Sistemas transacionais · E-commerce para alimentação · PostgreSQL · Segurança · Qualidade de software**

[English version](README.en.md) · [Aplicação pública](https://capivaralanches.app.br) · [07Dev](https://07devpagerp.com.br) · [GitHub do desenvolvedor](https://github.com/luisfecarneiro-dev)

> **Este repositório é um estudo de caso técnico, não o código-fonte do cliente.** Todo o material foi redigido de forma independente para demonstrar análise de requisitos, decisões de arquitetura, problemas de engenharia e evidências registradas de validação. Nenhum código proprietário, informação de pedidos ou configuração operacional está incluído.

## Resumo

**Capivara Lanches / Chalezinho do Capivara** é uma aplicação comercial de cardápio digital e gestão de pedidos desenvolvida para um estabelecimento de alimentação em Minas Gerais. A solução contempla catálogo, seleção de opções e adicionais, carrinho, pedidos para entrega e retirada, atendimento por mesa/QR, acompanhamento de pedidos e operações internas de cozinha e gestão.

**Papel:** desenvolvimento full stack pela **07Dev**, da análise e modelagem de regras de negócio à interface responsiva, backend, integração com PostgreSQL, mecanismos de proteção, implantação e documentação operacional.

**Tecnologias documentadas:** Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS 4, PostgreSQL (Neon), Drizzle ORM, Zod, Vercel Blob/Sharp, Vitest e Playwright. A stack pode evoluir; trata-se de um retrato do repositório analisado.

**Estado da evidência:** o documento privado de aceite **v1.0.0 (26/08/2026)** registra validação de fluxos comerciais, implantação e **215 testes unitários/de contrato**. Commits posteriores documentam correções de isolamento de tracking, resolução de sessões de mesa e tratamento de erros de rate limit. **Não foi feita nova execução de CI, testes ou auditoria ao vivo para este estudo de caso.**

## Problema de engenharia

Um pedido não é apenas uma lista de produtos no navegador. Preços, adicionais, estoque, frete, disponibilidade e transições de status precisam ser consistentes mesmo se o cliente atualizar a página, repetir uma requisição, trocar de dispositivo ou enfrentar uma conexão instável. Para pedidos em mesa, duas pessoas podem tentar reservar a mesma sessão; na cozinha, alterações de estado devem ser rastreáveis.

O desenvolvimento priorizou **regras de negócio no servidor, idempotência, limites de acesso e recuperação operacional** — não somente a aparência do cardápio.

## Visão de arquitetura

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

## Três decisões de engenharia

1. **O servidor decide o preço.** Subtotal, adicionais, taxas e disponibilidade são validados novamente durante o checkout. O total enviado pelo navegador não é uma fonte confiável.
2. **Pedidos têm proteção contra duplicação.** O contrato documenta uso de chave de idempotência e gravação transacional. Uma tentativa repetida não deve criar várias vendas equivalentes.
3. **Operações de mesa são modeladas como estados.** Sessões vinculadas a QR usam identificadores não triviais e transições explícitas; disputas de reserva e tentativas inválidas exigem respostas coerentes.

Veja os documentos sobre [confiabilidade de pedidos](docs/04-order-consistency.md), [mesas e QR](docs/05-table-sessions.md) e [decisões arquiteturais](docs/03-decisions.md).

## Evidências e limites

| Evidência no repositório privado | Interpretação responsável |
| --- | --- |
| Documento de aceite datado de 26/08/2026 | Registro interno de fechamento da versão 1.0, não nova certificação independente |
| 215 testes unitários/de contrato aprovados no aceite | Número **histórico reportado**, não reexecutado neste repositório |
| Validação de segurança e matriz de endpoints descritas | Controles documentados; este estudo não comprova sua eficácia atual em produção |
| Correções posteriores de tracking/RLS e sessões de mesa | Mostram investigação e manutenção pós-release; não implicam ausência de outros bugs |

Não são divulgados números de vendas, conversão, disponibilidade, receitas ou impacto financeiro, pois não foram verificados para esta publicação.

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

**Autor:** Luís Felipe Guimarães Isaías Carneiro — Desenvolvedor Full Stack / 07Dev  
**Consolidação:** 11 de outubro de 2026 · [Aviso de propriedade e confidencialidade](NOTICE.md)
