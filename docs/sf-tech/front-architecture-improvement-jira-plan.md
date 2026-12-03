# SF Tech Front — Plano de Implementação (Estilo JIRA)

## EPIC SFTECH-FRONT-ARCH-01
Padronizar arquitetura de estado, tipagem, casos de uso e observabilidade no `sf-tech-front`, com validação por testes ao final.

### Escopo do EPIC
- Reduzir sobreposição entre `context`, `zustand` e `react-query`.
- Remover `any` progressivamente em módulos críticos.
- Expandir padrão de use-case por feature além de `checkout` e `sales`.
- Centralizar logging/erro no client.
- Desacoplar componentes com lógica residual relevante.
- Implementar testes para garantir regressão controlada.

---

## STORY SFTECH-FRONT-101
**Título:** Definir fronteiras finais de estado por domínio  
**Objetivo:** consolidar `react-query` (server-state), `zustand` (client-state persistente) e `context` (apenas composição/UI global e filtros específicos).  
**Critérios de aceite:**
- [ ] Remover dependência desnecessária de `FilterContextProvider` no bootstrap da aplicação.
- [ ] Consumidores de filtro passam a usar fonte única de estado para preço/filtro de produto.
- [ ] `pages/_app.tsx` mantém providers essenciais sem duplicidade de responsabilidade.
- [ ] Build e lint verdes.

## STORY SFTECH-FRONT-102
**Título:** Hardening de tipos e remoção progressiva de `any`  
**Objetivo:** reduzir risco de runtime e elevar segurança de tipos nas áreas críticas do front.  
**Critérios de aceite:**
- [ ] `any` removido dos módulos alvo desta etapa (forms, auth, aws config, account addresses, modais administrativos).
- [ ] Funções de validação com tipos genéricos seguros.
- [ ] Erros tratados como `unknown` com normalização apropriada.
- [ ] Build e lint verdes.

## STORY SFTECH-FRONT-103
**Título:** Expandir camada de use-cases por feature  
**Objetivo:** replicar padrão de extração de regra de negócio para hooks de aplicação em features além das já refatoradas.  
**Critérios de aceite:**
- [ ] Feature `account/addresses` com orquestração movida para hook de caso de uso.
- [ ] Componentes de UI ficam focados em render/interação.
- [ ] Contratos (tipos de retorno/comando) explícitos.
- [ ] Build e lint verdes.

## STORY SFTECH-FRONT-104
**Título:** Padronização de logs/erros no client  
**Objetivo:** substituir `console.*` espalhado por utilitário único de logging para observabilidade consistente.  
**Critérios de aceite:**
- [ ] Criar serviço/utilitário de logger client-side.
- [ ] Serviços e hooks críticos passam a usar logger padronizado.
- [ ] Logging sensível/sigiloso não exposto.
- [ ] Build e lint verdes.

## STORY SFTECH-FRONT-105
**Título:** Refino de UI desacoplada em componentes grandes remanescentes  
**Objetivo:** reduzir lógica de negócio residual em componentes de alta complexidade.  
**Critérios de aceite:**
- [ ] `ProductCard`/filtros e `Account Addresses` com menor acoplamento.
- [ ] Cálculos e regras movidos para hook/utilitários de aplicação.
- [ ] Componentes com responsabilidade única mais clara.
- [ ] Build e lint verdes.

## STORY SFTECH-FRONT-106
**Título:** Testes de regressão da nova camada de aplicação  
**Objetivo:** garantir previsibilidade após refatorações arquiteturais.  
**Critérios de aceite:**
- [ ] Cobrir funções/regras críticas dos hooks de caso de uso.
- [ ] Cobrir mapeamentos de pagamento, filtros e cenários de erro.
- [ ] Comando de testes documentado e executável no projeto.
- [ ] Build, lint e testes verdes.

---

## Ordem de execução
1. SFTECH-FRONT-101  
2. SFTECH-FRONT-102  
3. SFTECH-FRONT-103  
4. SFTECH-FRONT-104  
5. SFTECH-FRONT-105  
6. SFTECH-FRONT-106

## Checklist de entrega final
- [ ] Lint sem erros nos arquivos alterados.
- [ ] Build de produção funcionando.
- [ ] Testes executando e passando.
- [ ] Sem regressões funcionais nos fluxos de checkout, auth, sales admin e account addresses.
