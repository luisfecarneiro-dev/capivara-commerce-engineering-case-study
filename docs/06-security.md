# 06 — Segurança, privacidade e limites de confiança

## Modelo de ameaça resumido

Dados de carrinho, links de acompanhamento, tokens de sessão e ações da equipe têm necessidades diferentes de acesso. Não basta esconder controles visuais: **permissões devem ser verificadas no servidor e, onde aplicável, no banco**.

| Área | Ameaça | Controle descrito no projeto |
| --- | --- | --- |
| Checkout público | Manipulação de valores e payloads | Recalcular preços, validar entrada, aplicar limites |
| Histórico de pedidos | Acesso indevido entre sessões | Contexto da sessão e consultas com escopo |
| Operação da equipe | Ação sem autenticação ou por origem indevida | Sessão derivada, proteções contra CSRF e conferência de origem |
| Banco de dados | Leitura cruzada de loja/cliente | Contexto de negócio e políticas RLS |
| Upload de imagens | Arquivos malformados, metadados indesejados | Decodificação/reprocessamento e limites de tamanho |
| Tráfego público | Abuso de endpoints | Rate limiting e mensagens de erro controladas |

## Uma correção especialmente instrutiva

O histórico do repositório registra uma correção de **rastreamento de pedido sob RLS**. O contexto de loja precisava ser resolvido de maneira limitada e segura antes de avaliar acesso por referência de tracking. Também foram registrados testes de regressão para sessões e restrições entre lojas.

Isso mostra um trade-off real: **não ampliar a política de acesso apenas para fazer uma tela funcionar**. A correção deve preservar o mínimo de informação necessária à resolução contextual.

## Autenticação operacional

A documentação privada informa uso de troca de credencial inicial por **sessão derivada**, com cookie protegido no navegador. Este estudo deliberadamente não fornece nomes reais de variáveis, formato de token, exemplos de credenciais ou instruções de acesso ao painel do cliente.

## Proteção de dados

- Não exibir telefone, endereço completo ou dados de compra em logs públicos.
- Evitar incluir imagens de pedidos reais em estudos de caso.
- Exemplos e diagramas usam dados sintéticos.
- Respeitar titularidade e autorização de imagens/marca do cliente.

## Limitação de evidências

Estes controles constam da documentação e de testes descritos no repositório privado. Não foi executado pentest independente, auditoria de configuração de produção nem revisão integral das políticas atuais para redigir este estudo.

[Voltar ao índice](../README.md)
