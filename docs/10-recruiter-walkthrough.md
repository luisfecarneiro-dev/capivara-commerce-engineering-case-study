# 10 — Guia para entrevistas técnicas / Recruiter walkthrough

## Apresentação de 45 segundos — PT-BR

> Desenvolvi, pela 07Dev, um sistema comercial para uma operação de alimentação. Além da interface do cardápio, precisei lidar com regras de preço, pedidos transacionais, prevenção de duplicidade, sessões de mesa via QR e autorização. Usei Next.js, TypeScript, PostgreSQL/Neon e Drizzle. O ponto mais importante foi modelar o checkout como uma operação de domínio segura e consistente, não apenas como um formulário. Também participei de manutenção pós-release, incluindo correções de controle de acesso e tracking.

## 45-second overview — English

> I worked on a food-commerce platform through 07Dev. Beyond the digital menu UI, the system needed server-side pricing, transactional order creation, duplicate-request protection, QR-based table sessions and secure access boundaries. The documented stack includes Next.js, TypeScript, PostgreSQL on Neon and Drizzle. My main takeaway was treating checkout as a reliable domain operation rather than merely a form submission. I also handled post-release maintenance, including tracking-access and error-handling fixes.

## Perguntas esperadas

**Por que não confiar no preço enviado pelo frontend?** Porque o estado do navegador não é uma fonte de autoridade e pode estar desatualizado ou adulterado.

**Como proteger o checkout de pedidos duplicados?** Combinar chave de idempotência, unicidade adequada no banco, transação e resposta consistente para retries.

**Qual o risco mais sério das mesas por QR?** Confundir identificação física da mesa com autorização irrestrita para ler ou editar dados de uma sessão.

**O que você aprendeu com o bug de tracking/RLS?** Autorização depende de contexto corretamente resolvido; devemos corrigir a origem do contexto sem abrir acesso demais.

**Como você testaria uma mudança em preço/estoque?** Unitários do domínio, contratos, testes de integração em banco isolado e E2E com fluxo realista; depois smoke monitorado em produção.

**Quais limites você reconhece?** O estudo descreve registros históricos do repositório privado. Não mostra código nem comprova testes atuais em produção; explicaria as decisões usando diagramas e exemplos sintéticos.

## Roteiro de demonstração para recrutadores

1. Contexto e regras de negócio — 1 minuto.
2. Arquitetura e responsabilidade de cada camada — 2 minutos.
3. Fluxo de checkout e idempotência — 2 minutos.
4. Segurança, tracking e sessão de mesa — 2 minutos.
5. Um erro real, diagnóstico, decisão e teste de regressão — 2 minutos.
6. Perguntas e trade-offs — 2 minutos.

**Não apresentar:** tokens, logs do cliente, dados reais, acesso interno, rotas protegidas, segredos ou informações comerciais não autorizadas.

[Voltar ao índice](../README.md)
