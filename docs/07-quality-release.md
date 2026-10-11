# 07 — Qualidade, testes e release

## Ferramentas e estratégias documentadas

- **TypeScript:** checagem estática de tipos.
- **ESLint:** lint da codebase.
- **Vitest:** testes de regras de negócio e contratos.
- **Playwright:** jornadas de navegador e regressão responsiva.
- **Drizzle:** checagem e versionamento de migrations.
- **Revisões de segurança:** validação de políticas e contratos de acesso, headers e verificação estática de segredos.
- **Vercel/Neon:** estratégia documentada de preview, branch de banco e produção.

## Evidência histórica

O documento privado de aceite **v1.0.0 (26/08/2026)** marca fluxos de delivery, retirada, mesa, tracking e operação como aprovados. Também registra **215 testes unitários/de contrato**, validação de CI, deploy e controles de segurança durante aquele fechamento.

**Classificação:** registro interno do projeto, não captura produzida por este repositório. Não há promessa de que a suíte atual continue com o mesmo número ou resultado.

## O que veio depois

Commits subsequentes documentam pelo menos estes temas de correção:

- Contexto de segurança/RLS em consultas de acompanhamento de pedidos.
- Padronização da resolução e serialização de sessões de mesa.
- Melhoria da distinção entre erro de limite de requisições e pedido não encontrado.

Isso é evidência de **manutenção pós-lançamento**, não invalida o aceite histórico nem prova que todo o produto esteja livre de defeitos.

## Critérios para um novo release confiável

```mermaid
flowchart TD
    CHANGE[Alteração de código] --> REVIEW[Review técnico e de segurança]
    REVIEW --> TESTS[Unitários / contratos / tipo / lint]
    TESTS --> E2E[Testes de ponta a ponta em ambiente isolado]
    E2E --> DATA[Migrations e validação de dados]
    DATA --> HUMAN[Aceite funcional e visual humano]
    HUMAN --> DEPLOY[Deploy monitorado]
    DEPLOY --> OBS[Verificação e plano de rollback]
```

## Evidência ausente neste estudo

Não foram consultados resultados atuais de GitHub Actions, métricas de uptime, logs de produção ou confirmação recente de todos os cenários E2E. Logo, nenhum número de performance ou conformidade atual é atribuído ao projeto.

[Voltar ao índice](../README.md)
