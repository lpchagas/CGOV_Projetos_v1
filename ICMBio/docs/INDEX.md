# 📚 ICMBio GovBR Component Library - Índice de Documentação

> **Navegação inteligente por tipo de perfil e objetivo**  
> Última atualização: 07 de Fevereiro de 2026

---

## 🎯 Quick Start por Perfil

### 👨‍💻 Desenvolvedor Novo
**Tempo estimado: 8 horas**

```
1️⃣  Leia: 01-README.md (15 min)
    ↓
2️⃣  Leia: setup/02-SETUP-GUIDE.md (1-2h)
    ↓
3️⃣  Estude: components/03-COMPONENT-CATALOG.md (30 min)
    ↓
4️⃣  Execute: setup/04-SHAREPOINT-INTEGRATION.md (2h)
    ↓
5️⃣  Implemente: Escolha um componente para estudar
    ↓
6️⃣  Consulte: technical/06-TROUBLESHOOTING.md (conforme necessário)
```

### 🏗️ Arquiteto / Tech Lead
**Tempo estimado: 2-3 horas**

```
1️⃣  Leia: 01-README.md (15 min)
    ↓
2️⃣  Analise: components/03-COMPONENT-CATALOG.md (20 min)
    ↓
3️⃣  Revise: project-management/09-INTEGRATED-COMPONENTS-PLAN.md (1h)
    ↓
4️⃣  Acompanhe: project-management/IMPLEMENTATION-CHECKLIST.md (30 min)
    ↓
5️⃣  Avalie: technical/07-PROJECT-INFO.md - seção "Análise Técnica" (30 min)
```

### 🚀 DevOps / SRE
**Tempo estimado: 3-4 horas**

```
1️⃣  Leia: deployment/05-DEPLOYMENT-GUIDE.md (1-2h)
    ↓
2️⃣  Revise: setup/04-SHAREPOINT-INTEGRATION.md (1h)
    ↓
3️⃣  Consulte: technical/06-TROUBLESHOOTING.md (conforme necessário)
    ↓
4️⃣  Monitore: technical/07-PROJECT-INFO.md - seção "Monitoramento" (30 min)
```

### 👓 QA / Tester
**Tempo estimado: 4-5 horas**

```
1️⃣  Leia: 01-README.md (15 min)
    ↓
2️⃣  Estude: components/08-GOVBR-COMPLIANCE-REPORT.md (1h)
    ↓
3️⃣  Estude: components/10-GOVBRINPUT-COMPLIANCE-REPORT.md (1h)
    ↓
4️⃣  Implemente: templates/COMPONENT-TEST-TEMPLATE.html (2h)
    ↓
5️⃣  Execute: Testes de conformidade por componente
```

---

## 📖 Documentação Organizada por Tipo

### 🏠 INÍCIO
- **[01-README.md](01-README.md)** — Visão geral do projeto, status, arquitetura
  - O quê: Um projeto de componentes PCF conformes com DS-Gov
  - Por quê: Padronização visual e acessibilidade no SharePoint
  - Como: Implementação de 8 componentes com qualidade obrigatória
  - **Recomendado para:** Todos

---

### 🛠️ SETUP (Pasta: `/setup/`)
Documentos para configuração de ambiente e integração

#### [02-SETUP-GUIDE.md](setup/02-SETUP-GUIDE.md)
- Instalação de Node.js, .NET SDK, ferramentas
- Configuração de variáveis de ambiente
- Clone e setup do repositório
- Testes de verificação
- **Recomendado para:** Desenvolvedor novo, DevOps
- **Tempo:** 1-2 horas

#### [04-SHAREPOINT-INTEGRATION.md](setup/04-SHAREPOINT-INTEGRATION.md)
- Registrar app no Azure AD
- Configurar SharePoint Online
- Autenticação e permissões
- Deploy local para teste
- **Recomendado para:** DevOps, Desenvolvedor novo
- **Tempo:** 1-2 horas

---

### 🎨 COMPONENTS (Pasta: `/components/`)
Documentação de componentes implementados e conformidade

#### [03-COMPONENT-CATALOG.md](components/03-COMPONENT-CATALOG.md)
- Lista de 8 componentes: Button, Input, Select, Message, Card, Table, Header, Footer
- Especificações de cada um
- Estados e propriedades
- Links para compliance reports
- **Recomendado para:** Todos
- **Tempo:** 30 minutos

#### [08-GOVBR-COMPLIANCE-REPORT.md](components/08-GOVBR-COMPLIANCE-REPORT.md)
- Análise detalhada de conformidade: GovBrButton v1.1
- Cores, tipografia, espaçamento DS-Gov
- Testes técnicos (10 testes, 100% PASS)
- Acessibilidade WCAG 2.1 AA
- **Recomendado para:** Desenvolvedor, QA, Arquiteto
- **Tempo:** 1-2 horas

#### [10-GOVBRINPUT-COMPLIANCE-REPORT.md](components/10-GOVBRINPUT-COMPLIANCE-REPORT.md)
- Análise detalhada de conformidade: GovBrInput v1.0
- Suporte a 5 tipos de input com validação
- Testes técnicos (21 testes, 100% PASS)
- Acessibilidade e DS-Gov conformidade
- **Recomendado para:** Desenvolvedor, QA, Arquiteto
- **Tempo:** 1-2 horas

---

### 🚀 DEPLOYMENT (Pasta: `/deployment/`)
Guias de deploy em diferentes ambientes

#### [05-DEPLOYMENT-GUIDE.md](deployment/05-DEPLOYMENT-GUIDE.md)
- Preparação de pacotes (solução managed .zip)
- Deploy em Dev/Staging/Prod
- Rollback procedures
- Monitoramento e logs
- Troubleshooting de deploy
- **Recomendado para:** DevOps, Tech Lead
- **Tempo:** 2-3 horas

---

### 🔧 TECHNICAL (Pasta: `/technical/`)
Documentação técnica, troubleshooting e informações do projeto

#### [06-TROUBLESHOOTING.md](technical/06-TROUBLESHOOTING.md)
- Erros comuns (ESLint, TypeScript, bundle size)
- Build failures e soluções
- Problemas de integração com SharePoint
- FAQ técnico
- **Recomendado para:** Desenvolvedor, DevOps
- **Tempo:** Consulta conforme necessário

#### [07-PROJECT-INFO.md](technical/07-PROJECT-INFO.md)
- Stack tecnológico detalhado
- Arquitetura (PCF, npm, .NET)
- Estrutura de pastas
- Performance e otimizações
- Métricas técnicas
- **Recomendado para:** Arquiteto, Desenvolvedor experiente
- **Tempo:** 1 hora

---

### 📋 PROJECT MANAGEMENT (Pasta: `/project-management/`)
Planos, cronogramas e rastreamento de progresso

#### [09-INTEGRATED-COMPONENTS-PLAN.md](project-management/09-INTEGRATED-COMPONENTS-PLAN.md)
- Plano de 6 semanas para 8 componentes
- Cronograma por Sprint
- Escopo detalhado de cada componente
- Testes e quality gates obrigatórios
- Timeline: 7 fevereiro - 20 março 2026
- **Recomendado para:** Tech Lead, Desenvolvedor, QA
- **Tempo:** 1-2 horas

#### [PLAN-SUMMARY.md](project-management/PLAN-SUMMARY.md)
- Resumo executivo do plano
- Status atual (2/8 componentes)
- Próximas etapas (GovBrSelect)
- Riscos e mitigações
- **Recomendado para:** Gerente, Tech Lead
- **Tempo:** 15-30 minutos

#### [IMPLEMENTATION-CHECKLIST.md](project-management/IMPLEMENTATION-CHECKLIST.md)
- Checklist por componente (8 totais)
- Fases: Development → Testing → Integration → Approval
- Métricas de rastreamento
- Go/No-Go criteria
- **Recomendado para:** Tech Lead, QA Lead
- **Tempo:** Consulta durante execução

---

### 🔨 TEMPLATES (Pasta: `/templates/`)
Código reutilizável para novos componentes

#### [COMPONENT-TEMPLATE.ts](templates/COMPONENT-TEMPLATE.ts)
- Template TypeScript para novo componente PCF
- 200+ linhas com métodos pré-implementados:
  - `loadGovBrCSS()` - carregar estilos DS-Gov
  - `createUI()` - renderizar HTML
  - `applyGovBrStyles()` - aplicar cores/estilos
  - `validate()` - validação de dados
  - `addKeyboardNavigation()` - acessibilidade
  - `addFocusVisibleListener()` - WCAG AA
- **Uso:** Copiar para novo componente e customizar
- **Recomendado para:** Desenvolvedor
- **Tempo:** 1-2 horas (para customizar)

#### COMPONENT-TEST-TEMPLATE.html (a ser movido)
- Framework HTML para testes automatizados
- 13+ testes por componente
- Cobre: Colors, Typography, Accessibility, Responsividade, Performance
- Gera dashboard visual com resultados
- **Uso:** Copiar para novo componente e adaptar
- **Recomendado para:** QA, Desenvolvedor
- **Tempo:** 2-3 horas (para customizar)

---

## 🗂️ Estrutura de Pastas Completa

```
docs/
├── 01-README.md                    ← COMECE AQUI
├── INDEX.md                        ← VOCÊ ESTÁ AQUI
│
├── setup/
│   ├── 02-SETUP-GUIDE.md           Setup de ambiente
│   └── 04-SHAREPOINT-INTEGRATION.md Integração SharePoint
│
├── components/
│   ├── 03-COMPONENT-CATALOG.md     Catálogo de componentes
│   ├── 08-GOVBR-COMPLIANCE-REPORT.md Conformidade GovBrButton
│   └── 10-GOVBRINPUT-COMPLIANCE-REPORT.md Conformidade GovBrInput
│
├── deployment/
│   └── 05-DEPLOYMENT-GUIDE.md      Deploy e rollback
│
├── technical/
│   ├── 06-TROUBLESHOOTING.md       Problemas e soluções
│   └── 07-PROJECT-INFO.md          Informações técnicas
│
├── project-management/
│   ├── 09-INTEGRATED-COMPONENTS-PLAN.md Plano 6 semanas
│   ├── PLAN-SUMMARY.md             Resumo executivo
│   └── IMPLEMENTATION-CHECKLIST.md  Rastreamento
│
├── templates/
│   ├── COMPONENT-TEMPLATE.ts       Template TypeScript
│   └── COMPONENT-TEST-TEMPLATE.html Template de testes
│
└── _archive/                       Documentação antiga
```

---

## 🔍 Buscar por Tópico

### "Como faço para...?"

| Pergunta | Documento | Seção |
|----------|-----------|-------|
| ...instalar dependências? | setup/02-SETUP-GUIDE.md | Instalação |
| ...criar um novo componente? | templates/COMPONENT-TEMPLATE.ts | Início |
| ...testar conformidade DS-Gov? | components/08-GOVBR-COMPLIANCE-REPORT.md | Testes |
| ...fazer deploy? | deployment/05-DEPLOYMENT-GUIDE.md | Deploy |
| ...resolver erro X? | technical/06-TROUBLESHOOTING.md | Troubleshooting |
| ...entender a arquitetura? | technical/07-PROJECT-INFO.md | Arquitetura |
| ...saber o cronograma? | project-management/09-INTEGRATED-COMPONENTS-PLAN.md | Timeline |
| ...rastrear progresso? | project-management/IMPLEMENTATION-CHECKLIST.md | Status |

---

## 📊 Documentação por Número de Páginas

```
project-management/09-INTEGRATED-COMPONENTS-PLAN.md  : 50+ páginas (MAIS IMPORTANTE)
components/08-GOVBR-COMPLIANCE-REPORT.md             : 20+ páginas
components/10-GOVBRINPUT-COMPLIANCE-REPORT.md        : 20+ páginas
deployment/05-DEPLOYMENT-GUIDE.md                    : 28 páginas
setup/02-SETUP-GUIDE.md                             : 26 páginas
technical/06-TROUBLESHOOTING.md                     : 16 páginas
setup/04-SHAREPOINT-INTEGRATION.md                  : 15 páginas
project-management/PLAN-SUMMARY.md                  : 9 páginas
project-management/IMPLEMENTATION-CHECKLIST.md      : 9 páginas
technical/07-PROJECT-INFO.md                        : 4 páginas
components/03-COMPONENT-CATALOG.md                  : 3 páginas
01-README.md                                         : 10 páginas
```

---

## ✅ Listas de Verificação

### ✓ Antes de Começar a Desenvolver
- [ ] Ler 01-README.md (15 min)
- [ ] Completar setup/02-SETUP-GUIDE.md (2 horas)
- [ ] Revisar components/03-COMPONENT-CATALOG.md (30 min)
- [ ] Estudar template em templates/COMPONENT-TEMPLATE.ts (1 hora)
- [ ] Ler relatório de um componente pronto (1 hora)

### ✓ Antes de Implementar um Novo Componente
- [ ] Ler projeto em project-management/09-INTEGRATED-COMPONENTS-PLAN.md
- [ ] Revisar escopo específico do seu componente
- [ ] Estudar template TypeScript
- [ ] Revisar compliance report de componente similar
- [ ] Preparar ambiente (setup completo)

### ✓ Antes de Fazer Deploy
- [ ] Revisar deployment/05-DEPLOYMENT-GUIDE.md
- [ ] Passar por todos testes de qualidade
- [ ] Validar conformidade DS-Gov (95%+)
- [ ] Testar em Staging
- [ ] Preparar plano de rollback

---

## 🎓 Learning Path Sugerido

**Semana 1: Fundação** (8 horas)
- Dia 1: 01-README.md + setup/02-SETUP-GUIDE.md
- Dia 2: components/03-COMPONENT-CATALOG.md + templates/COMPONENT-TEMPLATE.ts
- Dia 3: components/08-GOVBR-COMPLIANCE-REPORT.md
- Dia 4: setup/04-SHAREPOINT-INTEGRATION.md

**Semana 2: Desenvolvimento** (16 horas)
- Estudar escopo do primeiro componente em 09-INTEGRATED-COMPONENTS-PLAN.md
- Implementar usando template
- Criar testes com COMPONENT-TEST-TEMPLATE.html
- Documentar conformidade

**Semana 3-6: Ciclo Iterativo**
- Repetir para próximos componentes
- Consultar technical/06-TROUBLESHOOTING.md conforme necessário
- Acompanhar checklist em IMPLEMENTATION-CHECKLIST.md

**Antes do Deploy**
- Revisar deployment/05-DEPLOYMENT-GUIDE.md
- Planejar release com Tech Lead
- Executar deploy em fases (Dev → Staging → Prod)

---

## 💡 Dicas Úteis

### 🔗 Links Rápidos
- **Status Atual:** project-management/PLAN-SUMMARY.md
- **Próximo Componente:** project-management/09-INTEGRATED-COMPONENTS-PLAN.md (seção "Sprint 2 - Dia 3")
- **Testes Exigidos:** components/08-GOVBR-COMPLIANCE-REPORT.md (seção "Testes Automatizados")
- **Deadline:** 20 de março de 2026

### 🎯 Objetivos Chave
1. **2/8 componentes:** GovBrButton (v1.1) + GovBrInput (v1.0) ✅ COMPLETO
2. **3/8 componentes:** Próximo é GovBrSelect (11-12 feb)
3. **Deploy ÚNICO:** Somente após todos os 8 componentes prontos
4. **Zero regressions:** Cada novo componente testado com os anteriores

### ⚠️ Regras Importantes
- ✅ Nenhum deploy até todos 8 componentes estarem prontos
- ✅ Conformidade DS-Gov 95%+ obrigatória antes de prosseguir
- ✅ WCAG 2.1 AA 100% exigido
- ✅ Testes automatizados 100% PASS exigido
- ✅ Documentação completa antes de integração

---

## 📞 Suporte

- **Problemas técnicos?** → technical/06-TROUBLESHOOTING.md
- **Dúvidas de deploy?** → deployment/05-DEPLOYMENT-GUIDE.md
- **Questões de cronograma?** → project-management/PLAN-SUMMARY.md
- **Padrão de código?** → templates/COMPONENT-TEMPLATE.ts

---

**Última atualização:** 07 de Fevereiro de 2026  
**Próxima revisão:** Após implementar GovBrSelect (12 de Fevereiro)
