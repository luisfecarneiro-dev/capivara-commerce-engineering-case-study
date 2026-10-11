# 09 — Aprendizados e manutenção real

## 1. RLS pode falhar por ausência de contexto, não apenas por política incorreta

Uma consulta pública de acompanhamento precisava resolver, de forma limitada, a qual contexto pertencia a referência do pedido. Sem isso, a política podia bloquear uma leitura legítima. A resposta correta é preservar a fronteira de acesso e corrigir o contexto/contrato, não desativar restrições.

**Demonstra:** análise de causa-raiz, segurança de dados e testes de regressão.

## 2. Estados de mesa exigem normalização rigorosa

O histórico de mudanças registra reparos de mapeamento/normalização de dados de sessão entre camadas. Mesmo com regras de domínio adequadas, diferenças de formato e ciclo de vida podem quebrar o checkout.

**Demonstra:** manutenção de contratos entre persistência, aplicação e interface.

## 3. Nem todo erro é “não encontrado”

Uma melhoria posterior de UX diferenciou falhas operacionais e limites de requisição de um recurso realmente inexistente. Retornar erro inadequado oculta a causa, prejudica suporte e confunde o usuário.

**Demonstra:** desenho de erros coerentes, observabilidade e recuperação da interface.

## 4. Checkout confiável exige decisões de domínio

Mesmo um carrinho aparentemente simples envolve estoque, adicionais, frete, desconto, modalidade e versão de preço. A regra central deve ser consolidada no servidor e testada com concorrência e repetição.

**Demonstra:** capacidade de pensar além da UI.

## 5. Documentação e aceite são snapshots

Um release registrado como aprovado em agosto não prova que todas as alterações posteriores foram testadas novamente. É importante apontar data, tipo de evidência, estado observado e lacunas de validação.

**Demonstra:** maturidade na comunicação técnica e respeito aos limites das evidências.

## Próximas melhorias plausíveis (propostas, não entregas)

- Provas reproduzíveis de idempotência sob concorrência com banco descartável.
- Matriz de testes E2E mínima por jornada e dispositivo.
- Relatórios automatizados de regressões de schema/autorizações.
- Métricas operacionais sem exposição de dados pessoais.
- Runbook público sintético para incidentes comuns.

[Voltar ao índice](../README.md)
