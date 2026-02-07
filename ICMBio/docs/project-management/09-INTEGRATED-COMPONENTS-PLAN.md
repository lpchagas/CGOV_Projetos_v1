# 09 - Plano Integrado de Componentes com Testes de Qualidade

> **Projeto**: ICMBio GovBR Component Library  
> **Data**: 07/02/2026  
> **Versão**: 1.0  
> **Estratégia**: Desenvolvimento iterativo com validação de qualidade entre componentes

---

## 📋 Visão Geral

Este documento define o plano integrado para implementar todos os 8 componentes do DS-Gov, com testes de qualidade completos **antes** de passar para o próximo componente.

### Objetivos
- ✅ Implementar componentes com 95%+ conformidade DS-Gov
- ✅ Validar acessibilidade (WCAG 2.1 AA) antes de cada deploy
- ✅ Executar testes automatizados para cada novo componente
- ✅ Criar documentação de qualidade
- ✅ **Não fazer deploy até que todos os componentes estejam testados**

---

## 🎯 Componentes a Implementar (Ordem Recomendada)

### **Fase 1: Componentes de Entrada (Sprint 2)**

#### 1️⃣ **GovBrInput** 🟡 PRÓXIMO
**Prioridade**: 🔴 ALTA  
**Dependência**: Nenhuma  
**Tempo Estimado**: 4-6 horas  

**Escopo:**
- Campo de texto com rótulo
- Tipos: text, email, tel, url, password
- Estados: default, focus, disabled, error
- Validação em tempo real
- Ícone de status (sucesso/erro)
- Helper text (texto de ajuda)

**Especificações DS-Gov a Seguir:**
- Tipografia: Rawline (14px normal, 16px com foco)
- Cores: #1351b4 (foco), #e52207 (erro)
- Altura: 40px (medium)
- Border: 1px solid, 2px on focus

**Entregáveis:**
- [ ] index.ts (componente implementado)
- [ ] ControlManifest.Input.xml (propriedades)
- [ ] Tests: input.test.html (10+ testes automatizados)
- [ ] Conformidade: relatório 95%+
- [ ] Acessibilidade: WCAG 2.1 AA validado

---

#### 2️⃣ **GovBrSelect** 🟡 PRÓXIMO
**Prioridade**: 🔴 ALTA  
**Dependência**: GovBrInput (padrões visuais)  
**Tempo Estimado**: 5-7 horas  

**Escopo:**
- Dropdown com opções
- Label e placeholder
- Busca/filtro de opções
- Grupos de opções
- Ícone chevron animado
- Validação

**Especificações:**
- Altura: 40px
- Largura: 100% do container
- Suporta múltiplas opções: max 200 items
- Keyboard navigation (arrow keys, enter, esc)

**Entregáveis:**
- [ ] index.ts (componente implementado)
- [ ] ControlManifest.Input.xml
- [ ] Tests: select.test.html
- [ ] Conformidade: relatório 95%+
- [ ] Keyboard navigation testado

---

#### 3️⃣ **GovBrMessage** 🟡 PRÓXIMO
**Prioridade**: 🔴 ALTA  
**Dependência**: Nenhuma  
**Tempo Estimado**: 3-4 horas  

**Escopo:**
- Mensagens de feedback (sucesso, erro, aviso, info)
- Ícone + texto + botão fechar
- Animação de entrada/saída
- Auto-hide (opcional)
- Suporte a HTML no texto

**Tipos:**
- success: verde #168821
- error: vermelho #e52207
- warning: amarelo #ffcd07
- info: azul #155bcb

**Entregáveis:**
- [ ] index.ts
- [ ] ControlManifest.Input.xml
- [ ] Tests: message.test.html
- [ ] Conformidade: 95%+

---

### **Fase 2: Componentes de Visualização (Sprint 3)**

#### 4️⃣ **GovBrCard** 🟢 FUTURO
**Prioridade**: 🟡 MÉDIA  
**Dependência**: GovBrButton (reutilização)  
**Tempo Estimado**: 3-5 horas  

**Escopo:**
- Container com sombra e padding
- Variações: default, elevated, outlined
- Suporte a imagem de capa
- Título, descrição, footer
- Ações com botões

---

#### 5️⃣ **GovBrTable** 🟢 FUTURO
**Prioridade**: 🔴 ALTA  
**Dependência**: GovBrButton, GovBrMessage  
**Tempo Estimado**: 8-10 horas  

**Escopo:**
- Tabela com sort, filtro, paginação
- Cabeçalho sticky
- Responsividade (mobile-friendly)
- Seleção de linhas
- Ações em linha (editar, deletar)
- Suporta até 10k linhas com virtualização

---

### **Fase 3: Componentes de Layout (Sprint 4)**

#### 6️⃣ **GovBrHeader** 🟢 FUTURO
**Prioridade**: 🟡 MÉDIA  
**Tempo Estimado**: 4-6 horas  

#### 7️⃣ **GovBrFooter** 🟢 FUTURO
**Prioridade**: 🟢 BAIXA  
**Tempo Estimado**: 2-3 horas  

---

## 🧪 Plano de Testes de Qualidade (Padrão para Cada Componente)

### **Nível 1: Testes Técnicos Automatizados**

```javascript
// Cada componente terá teste HTML com validações:
1. Conformidade com DS-Gov (cores, tipografia, espaçamentos)
2. Acessibilidade (WCAG 2.1 AA):
   - Contraste de cores (4.5:1 para texto)
   - Keyboard navigation (Tab, Enter, Arrow keys, Esc)
   - ARIA labels e roles
   - Focus indicators visíveis
3. Responsividade:
   - Mobile (320px)
   - Tablet (768px)
   - Desktop (1024px+)
4. Estados:
   - Default, hover, focus, active, disabled, loading
5. Performance:
   - Bundle size < 15KB minificado
   - Renderização < 100ms
6. Compatibilidade de navegadores:
   - Chrome, Edge, Firefox (últimas 2 versões)
```

### **Nível 2: Testes de Integração**

```markdown
1. Integração com SharePoint Lists
   - Ligar a campos Dataverse
   - Sincronização de dados
   - Trigger de formulas Power Fx

2. Integração com outros componentes
   - Compatibilidade visual
   - Reutilização de CSS
   - Ordem de z-index

3. Validação cruzada
   - GovBrInput com GovBrMessage (erros)
   - GovBrSelect com GovBrTable (filtro)
   - GovBrButton com GovBrCard (ações)
```

### **Nível 3: Testes de Qualidade Manual**

```markdown
1. Comparação visual
   - Lado a lado com componentes DS-Gov oficiais
   - Verificar pixels, cores, espaçamentos

2. Testes de usabilidade
   - Fluxo de interação natural
   - Feedback visual claro
   - Performance em aplicação real

3. Testes de acessibilidade manual
   - Navegação apenas com teclado
   - Teste com screen reader (NVDA)
   - Zoom até 200%
```

### **Nível 4: Checklist de Aprovação**

```markdown
✅ Técnico:
  - [ ] 95%+ conformidade DS-Gov
  - [ ] 0 erros ESLint/TypeScript
  - [ ] Bundle size < 15KB
  - [ ] Todos os testes automatizados: PASS
  - [ ] Sem warnings de console

✅ Acessibilidade:
  - [ ] WCAG 2.1 AA completo
  - [ ] Keyboard navigation funciona
  - [ ] Focus indicators visíveis
  - [ ] ARIA labels implementadas
  - [ ] Contraste 4.5:1+

✅ Documentação:
  - [ ] Documentação de uso
  - [ ] Exemplos de código
  - [ ] Screenshots
  - [ ] Tabela de propriedades

✅ Integração:
  - [ ] Funciona em Canvas Apps
  - [ ] Funciona em Model-driven Apps
  - [ ] Sincroniza com SharePoint
  - [ ] Compatível com Power Fx
```

---

## 📅 Cronograma Detalhado

### **HOJE - GovBrButton v1.1 ✅**
- Status: **COMPLETO E TESTADO**
- Conformidade: 95%
- Bundle: 8.72 KB
- Testes: 10/10 passou

### **Semana 1 (07-13 Fev)**
**Sprint 2.1 - GovBrInput**
- Seg-Ter: Desenvolvimento (4h)
- Qua: Testes e melhorias (2h)
- Qui: Integração e validação
- Sex: Aprovação final

**Sprint 2.2 - GovBrSelect**
- Seg-Ter: Desenvolvimento
- Qua-Qui: Testes
- Sex: Aprovação

**Sprint 2.3 - GovBrMessage**
- Seg-Ter: Desenvolvimento
- Qua: Testes e integração
- Qui-Sex: Refinamento

### **Semana 2-3 (14-28 Fev)**
**Sprint 3 - Componentes de Visualização**
- GovBrCard
- GovBrTable (mais complexo, 2 semanas)

### **Semana 4-5 (01-15 Mar)**
**Sprint 4 - Componentes de Layout**
- GovBrHeader
- GovBrFooter

### **Semana 6 (16-20 Mar)**
**Deploy Final**
- Pacote único com todos os 8 componentes
- Testes de smoke/integração final
- Deploy no Power Platform

---

## 📊 Estrutura de Testes

Cada componente terá:

```
GovBrNomeComponente/
├── index.ts                    # Implementação
├── ControlManifest.Input.xml   # Propriedades
├── NomeComponente.test.html    # Testes automatizados (❌ → ✅)
└── conformity-report.md        # Relatório de conformidade
```

### Arquivo de Testes (NomeComponente.test.html)

Padrão similar ao `button.test.html` existente:

```html
<script>
  class ComponentTester {
    // 1. Testes de cores (DS-Gov spec)
    testColors() { ... }
    
    // 2. Testes de tipografia
    testTypography() { ... }
    
    // 3. Testes de acessibilidade
    testAccessibility() { ... }
    
    // 4. Testes de responsividade
    testResponsiveness() { ... }
    
    // 5. Testes de estados
    testStates() { ... }
    
    // 6. Testes de integração SharePoint
    testSharePointIntegration() { ... }
    
    // Executar todos
    runAllTests() { ... }
    
    // Gerar relatório com taxa de conformidade
    generateReport() { ... }
  }
</script>
```

---

## 🛠️ Processo Iterativo

### Para cada novo componente:

#### **Fase 1: Desenvolvimento (estimado 4h)**
```bash
# 1. Criar pasta do componente
mkdir GovBrNomeComponente

# 2. Copiar e adaptar de GovBrButton
# 3. Implementar propriedades no XML
# 4. Implementar lógica em TypeScript
npm run build  # Validar compilação
```

#### **Fase 2: Testes Automatizados (estimado 2h)**
```bash
# 1. Criar arquivo .test.html baseado em button.test.html
# 2. Adicionar validações específicas do componente
# 3. Executar no navegador
# 4. Conseguir 95%+ de aprovação

✅ Testes PASS? → Próxima fase
❌ Testes FAIL? → Voltar ao desenvolvimento
```

#### **Fase 3: Integração (estimado 1-2h)**
```bash
# 1. Empacotar solução
dotnet build --configuration Release

# 2. Extrair e validar .zip
Expand-Archive ...

# 3. Testar em Power Apps test harness
# 4. Validar integração com componentes anteriores
```

#### **Fase 4: Aprovação (estimado 1h)**
```bash
# Checklist final:
- [ ] 95%+ conformidade DS-Gov
- [ ] WCAG 2.1 AA
- [ ] Todos testes: PASS
- [ ] Documentação: completa
- [ ] Bundle size OK
- [ ] Integração: funciona

✅ SIM para todos? → Componente APROVADO
❌ NÃO em algum? → Voltar ao desenvolvimento
```

---

## 📈 Métricas de Sucesso

### Métricas Técnicas
| Métrica | Alvo | Passo 1 (Button) | Status |
|---------|------|------------------|--------|
| Conformidade DS-Gov | 95%+ | 95% | ✅ |
| WCAG 2.1 AA | 100% | 100% | ✅ |
| ESLint errors | 0 | 0 | ✅ |
| Bundle size | <15KB | 8.72KB | ✅ |
| Testes automatizados | 100% PASS | 10/10 | ✅ |

### Métricas de Projeto
| Métrica | Meta |
|---------|------|
| Componentes implementados | 8/8 |
| Taxa média de conformidade | 95%+ |
| Tempo total (6 semanas) | 120h |
| Deploy final | 20/03/2026 |

---

## 🔄 Workflow Recomendado

### Cada dia de desenvolvimento:

```
Manhã (4h):
├── Review do dia anterior
├── Implementação do novo componente (2-3h)
└── Build e validação inicial (30m)

Tarde (4h):
├── Desenvolvimento de testes automatizados (1-2h)
├── Testes de integração (1-2h)
├── Documentação (30m)
└── Planning para próximo dia
```

### Gate de aprovação entre componentes:

```
GovBrButton v1.1 ✅
    ↓
GovBrInput (dev + testes + integração)
    ↓
✅ Aprovado → GovBrSelect (dev + testes + integração)
    ↓
✅ Aprovado → GovBrMessage (dev + testes + integração)
    ↓
✅ Aprovado → [continuar fases 2 e 3]
    ↓
Final: Pacote único com 8 componentes
    ↓
Deploy Power Platform
```

---

## 📚 Documentação Requerida

Para cada componente aprovado, criar/atualizar:

1. **Documentação de Desenvolvimento** (`ComponentName-DEV.md`)
   - Arquitetura do componente
   - Código-fonte comentado
   - Decisões de design

2. **Documentação de Uso** (`ComponentName-USAGE.md`)
   - Como usar em Canvas Apps
   - Como usar em Model-driven Apps
   - Exemplos práticos
   - Screenshots

3. **Relatório de Conformidade** (`ComponentName-CONFORMITY.md`)
   - Comparação DS-Gov
   - Testes realizados
   - Taxa de aprovação

4. **Changelog** (atualizar `CHANGELOG.md`)
   - Versão do componente
   - Data de implementação
   - Features incluídas
   - Issues conhecidas

---

## ⚠️ Riscos e Mitigações

| Risco | Probabilidade | Impacto | Mitigação |
|-------|--------------|--------|-----------|
| Componentes incompatíveis entre si | Média | Alto | Testes de integração entre componentes |
| Regressão no componente anterior | Média | Médio | Testes automatizados para cada versão |
| SharePoint não sincroniza corretamente | Média | Alto | Testes com dados reais do SharePoint |
| Performance com muitos componentes | Baixa | Médio | Monitoramento de bundle size, profiling |
| Incompatibilidade navegadores | Baixa | Médio | Testes em Chrome, Edge, Firefox |

---

## 🎬 Próximos Passos

### **IMEDIATAMENTE (Hoje):**
1. ✅ Você aprova este plano
2. Confirmar cronograma com equipe
3. Definir responsáveis por componente
4. Setup de ambiente para desenvolvimento

### **AMANHÃ (Dia 08/02):**
1. Iniciar desenvolvimento de **GovBrInput**
2. Criar template de testes (baseado em button.test.html)
3. Agendar validação com CGGE

### **PRÓXIMA SEMANA:**
1. GovBrInput → COMPLETO E TESTADO
2. GovBrSelect → COMPLETO E TESTADO
3. GovBrMessage → COMPLETO E TESTADO
4. Review de qualidade

---

## 📞 Contato e Escalações

- **Responsável Técnico**: [Seu nome]
- **Aprovador QA**: [Nome do QA]
- **Stakeholder Principal**: CGGE/ICMBio
- **Escalação de Bloqueios**: [Email de escalação]

---

**Status**: 🟡 PLANEJADO  
**Versão**: 1.0  
**Próxima Revisão**: 07/02/2026 (após aprovação inicial)

---

## 📎 Apêndices

### Apêndice A: Template para Novo Componente

Após aprovar este plano, usaremos templates para acelerar o desenvolvimento:
- Template TypeScript (padrões e estrutura)
- Template ControlManifest.xml (propriedades padrão)
- Template HTML de testes (10+ validações)
- Template Relatório conformidade

### Apêndice B: Checklist Final de Deploy

Antes de fazer deploy final de todos os 8 componentes:
- [ ] Todos os 8 componentes implementados
- [ ] 8/8 componentes com 95%+ conformidade
- [ ] 8/8 componentes com WCAG 2.1 AA
- [ ] Testes de integração cruzada: PASS
- [ ] Documentação completa
- [ ] Changelog atualizado
- [ ] Backup do SharePoint feito
- [ ] Aprovação final do CGGE
