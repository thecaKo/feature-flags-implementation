# Feature Flag & Config Service em Tempo Real

## 1. Visão Geral

Este documento descreve os **requisitos funcionais, não funcionais, casos de uso, restrições e expectativas** de um sistema de **Feature Flag e Configuração Dinâmica em Tempo Real**, projetado para uso em **ambiente de produção real**.

O sistema deve permitir **ativar, desativar e modificar comportamentos de aplicações sem novo deploy**, garantindo **segurança, previsibilidade, consistência e resiliência a falhas**.

Este não é um sistema de experimento acadêmico. Ele deve suportar uso corporativo.

---

## 2. Objetivos do Sistema

- Ativar/desativar funcionalidades sem redeploy
- Permitir rollout gradual de features
- Centralizar configurações dinâmicas
- Garantir fallback seguro em caso de falhas
- Não impactar disponibilidade da aplicação cliente

---

## 3. Escopo

### Dentro do escopo

- Feature flags booleanas
- Feature flags baseadas em contexto
- Rollout percentual consistente
- Configurações dinâmicas (JSON, number, string)
- Atualização em tempo real
- Cache resiliente no cliente
- Versionamento de alterações

### Fora do escopo (neste projeto)

- Experimentos A/B avançados
- Machine learning para decisão de rollout
- Interface gráfica complexa
- Multi-region global

---

## 4. Conceitos Fundamentais

### Feature Flag

Uma chave lógica que controla comportamento da aplicação em tempo de execução.

Exemplo:

```json
{
  "key": "new_checkout",
  "enabled": true
}
```

### Configuração Dinâmica

Uma configuração mutável em runtime que altera parâmetros da aplicação.

Exemplo:

```json
{
  "checkout_config": {
    "max_installments": 6,
    "min_value": 50
  }
}
```

---

## 5. Requisitos Funcionais

### RF01 — Criar Feature Flag

- O sistema deve permitir criar uma feature flag com:
  - chave única
  - tipo (boolean, number, string, json)
  - estado inicial

---

### RF02 — Ativar / Desativar Globalmente

- Deve existir um **kill switch global**
- Se desativada, nenhuma regra pode sobrescrevê-la

---

### RF03 — Avaliação por Contexto

O sistema deve avaliar flags com base em contexto:

```ts
{
  userId?: string
  companyId?: string
  plan?: string
  environment: 'dev' | 'staging' | 'prod'
}
```

---

### RF04 — Regras Prioritárias

- Regras devem possuir prioridade explícita
- A primeira regra válida encerra a avaliação

Ordem típica:

1. Usuário
2. Empresa
3. Plano
4. Ambiente
5. Rollout percentual

---

### RF05 — Rollout Percentual Consistente

- Rollout deve ser determinístico
- Um usuário não pode alternar de estado entre requests

Regra:

```ts
hash(userId + featureKey) % 100 < percentage;
```

---

### RF06 — Configuração Não Booleana

- O sistema deve suportar retorno de valores dinâmicos
- O client deve validar o tipo do retorno

---

### RF07 — Atualização em Tempo Real

- Clientes devem receber atualizações sem polling agressivo
- Tecnologias aceitas:
  - WebSocket
  - SSE

---

### RF08 — Snapshot Inicial

- Ao iniciar, o client deve receber um snapshot completo
- A aplicação não pode bloquear sua inicialização

---

### RF09 — Cache Local

- O SDK deve manter cache em memória
- Deve existir TTL configurável
- Última versão válida deve ser preservada

---

### RF10 — Versionamento

- Toda alteração deve gerar nova versão
- Versões anteriores não podem ser sobrescritas

---

## 6. Requisitos Não Funcionais

### RNF01 — Alta Disponibilidade

- Falha do serviço não pode derrubar aplicações clientes

---

### RNF02 — Baixa Latência

- Avaliação local deve ser O(1)

---

### RNF03 — Segurança

- Tokens read-only para clientes
- Escrita restrita a admins

---

### RNF04 — Observabilidade

- Logs estruturados com:
  - feature key
  - versão
  - regra aplicada

---

### RNF05 — Escalabilidade Horizontal

- Serviço deve escalar sem estado
- Cache distribuído permitido

---

## 7. O que **NÃO PODE** acontecer

❌ Aplicação quebrar se o serviço cair

❌ Feature piscar (on/off) para o mesmo usuário

❌ Avaliação depender de chamada remota síncrona

❌ Atualizações destruírem versões anteriores

❌ Cliente conseguir alterar flags

❌ Falta de fallback seguro

---

## 8. Casos de Uso

### UC01 — Kill Switch em Produção

1. Admin desativa flag
2. Evento é emitido
3. Clientes atualizam cache
4. Feature desliga instantaneamente

---

### UC02 — Rollout Gradual

1. Feature inicia em 5%
2. Aumenta para 20%
3. Atinge 100%
4. Nenhum usuário alterna de estado

---

### UC03 — Configuração Dinâmica

1. Produto muda parâmetro
2. Backend reflete mudança sem deploy

---

### UC04 — Falha do Serviço

1. Serviço fica indisponível
2. Aplicação continua usando cache
3. Nenhuma request falha

---

## 9. Critérios de Aceitação

- SDK nunca lança exceção por falha externa
- Avaliação é consistente
- Feature pode ser desligada instantaneamente
- Cache se recupera automaticamente

---

## 10. Indicadores de Maturidade (Pleno)

- Decisões documentadas
- Trade-offs explícitos
- Falhas simuladas
- Testes cobrindo regras críticas

---

## 11. Conclusão

Este sistema deve ser tratado como **infraestrutura crítica**.

Se bem implementado:

- Reduz risco
- Aumenta velocidade
- Demonstra maturidade técnica real
