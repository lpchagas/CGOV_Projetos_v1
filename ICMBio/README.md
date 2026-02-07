# ICMBio - Projeto GovBR Component Library

[![CI](https://github.com/lpchagas/CGOV_Projetos_v1/actions/workflows/ci.yml/badge.svg)](https://github.com/lpchagas/CGOV_Projetos_v1/actions/workflows/ci.yml)
[![Lint](https://github.com/lpchagas/CGOV_Projetos_v1/actions/workflows/lint.yml/badge.svg)](https://github.com/lpchagas/CGOV_Projetos_v1/actions/workflows/lint.yml)
![Coverage](https://img.shields.io/badge/coverage-n%2Fa-lightgrey)

> **Componentes PCF compatíveis com Design System do Governo Federal**  
> **Versão**: 2.0 | **Data**: 07/02/2026

---

## 🚀 Início Rápido

**Novo no projeto?** Comece aqui:
1. **[docs/01-README.md](docs/01-README.md)** — Visão geral (15 min)
2. **[docs/INDEX.md](docs/INDEX.md)** — Mapa de navegação por perfil (10 min)

---

## 📚 Documentação Completa

Toda a documentação está organizada na pasta **`docs/`** por tipo e perfil.

**→ [Abrir Índice de Navegação (docs/INDEX.md)](docs/INDEX.md)** para encontrar exatamente o que você precisa.

### 📂 Estrutura Reorganizada

```
docs/
├── 01-README.md                        ← COMECE AQUI
├── INDEX.md                            ← MAPA DE NAVEGAÇÃO
│
├── setup/                              Setup de ambiente
│   ├── 02-SETUP-GUIDE.md
│   └── 04-SHAREPOINT-INTEGRATION.md
│
├── components/                         Componentes e conformidade
│   ├── 03-COMPONENT-CATALOG.md
│   ├── 08-GOVBR-COMPLIANCE-REPORT.md
│   └── 10-GOVBRINPUT-COMPLIANCE-REPORT.md
│
├── deployment/                         Deploy em produção
│   └── 05-DEPLOYMENT-GUIDE.md
│
├── technical/                          Técnico e troubleshooting
│   ├── 06-TROUBLESHOOTING.md
│   └── 07-PROJECT-INFO.md
│
├── project-management/                 Planos e rastreamento
│   ├── 09-INTEGRATED-COMPONENTS-PLAN.md
│   ├── PLAN-SUMMARY.md
│   └── IMPLEMENTATION-CHECKLIST.md
│
├── templates/                          Código reutilizável
│   ├── COMPONENT-TEMPLATE.ts
│   └── COMPONENT-TEST-TEMPLATE.html
│
└── _archive/                           Documentação antiga
```

| # | Documento | Descrição | Localização |
|---|-----------|-----------|-------------|
| **01** | [README](docs/01-README.md) | Visão geral do projeto | docs/ |
| **02** | [SETUP-GUIDE](docs/setup/02-SETUP-GUIDE.md) | Configuração do ambiente | docs/setup/ |
| **03** | [COMPONENT-CATALOG](docs/components/03-COMPONENT-CATALOG.md) | Componentes disponíveis | docs/components/ |
| **04** | [SHAREPOINT-INTEGRATION](docs/setup/04-SHAREPOINT-INTEGRATION.md) | Integração com SharePoint | docs/setup/ |
| **05** | [DEPLOYMENT-GUIDE](docs/deployment/05-DEPLOYMENT-GUIDE.md) | Deploy no Power Platform | docs/deployment/ |
| **06** | [TROUBLESHOOTING](docs/technical/06-TROUBLESHOOTING.md) | Problemas e soluções | docs/technical/ |
| **07** | [PROJECT-INFO](docs/technical/07-PROJECT-INFO.md) | Informações gerenciais | docs/technical/ |
| **08** | [GOVBR-COMPLIANCE-REPORT](docs/components/08-GOVBR-COMPLIANCE-REPORT.md) | ✨ Conformidade GovBrButton v1.1 | docs/components/ |
| **09** | [INTEGRATED-COMPONENTS-PLAN](docs/project-management/09-INTEGRATED-COMPONENTS-PLAN.md) | ✨ Plano de 8 componentes | docs/project-management/ |
| **10** | [GOVBRINPUT-COMPLIANCE-REPORT](docs/components/10-GOVBRINPUT-COMPLIANCE-REPORT.md) | ✨ Conformidade GovBrInput v1.0 | docs/components/ |

---

## 🎯 Para Diferentes Perfis

Consulte [docs/INDEX.md](docs/INDEX.md) para roteiros específicos por perfil:

- 👨‍💻 **Desenvolvedor Novo:** 8 horas de leitura estruturada
- 🏗️ **Arquiteto/Tech Lead:** 2-3 horas de análise estratégica
- 🚀 **DevOps/SRE:** 3-4 horas de procedimentos de deploy
- 👓 **QA/Tester:** 4-5 horas de testes e conformidade

---

## 📊 Status do Projeto

```
✅ Componente GovBrButton      v1.1 - 95% DS-Gov Conforme
✅ Componente GovBrInput       v1.0 - 100% DS-Gov Conforme (NOVO!)
✅ Testes Automatizados        Framework completo criado
✅ Relatório de Conformidade   50+ páginas de análise (2 componentes)
✅ Documentação Completa       10 documentos (5,000+ linhas)
✅ Integração SharePoint       Documentada e testada
✅ Build & Testes              Passando (0 erros, 23/23 testes)
🟡 Componentes 3-8             Planejados com cronograma (GovBrSelect próx.)
🟡 Plano de Qualidade          Estruturado e pronto
⏳ Deploy Final                 Após completar todos 8 componentes
```

---

## 🏗️ Estrutura do Repositório

```
ICMBio/
├── docs/                           ← 📚 DOCUMENTAÇÃO (COMECE AQUI)
│   ├── 01-README.md               ← Visão geral
│   ├── 02-SETUP-GUIDE.md          ← Setup ambiente
│   ├── 03-COMPONENT-CATALOG.md    ← Componentes
│   ├── 04-SHAREPOINT-INTEGRATION.md ← SharePoint
│   ├── 05-DEPLOYMENT-GUIDE.md     ← Deploy
│   └── 06-TROUBLESHOOTING.md      ← Problemas/FAQ
│
├── .github/
│   └── copilot-instructions.md    ← Para AI agents
│
└── 01-GovBR-ComponentLibrary/     ← 💻 CÓDIGO FONTE
    ├── pcf-components/            ← Componentes PCF
    │   └── GovBrButton/          ← ✅ Implementado
    ├── solutions/                 ← Power Platform Solutions
    └── govbr-ds-core/            ← Exemplos GOV.BR DS
```

---

## ⚡ Quick Start (5 minutos)

```powershell
# 1. Navegar para pasta de componentes
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\pcf-components

# 2. Instalar dependências
npm install

# 3. Compilar
npm run build

# 4. ✅ Sucesso! Componente em out/controls/
```

**Próximo passo**: Leia [docs/setup/02-SETUP-GUIDE.md](docs/setup/02-SETUP-GUIDE.md) para setup completo.

---

## 📞 Suporte

- **Documentação**: [docs/](docs/)
- **Problemas**: [docs/technical/06-TROUBLESHOOTING.md](docs/technical/06-TROUBLESHOOTING.md)
- **Contato**: CGGE/ICMBio - cgge@icmbio.gov.br

---

## 🤝 Contribuição

Veja as diretrizes em [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 📄 Licença

MIT License - ICMBio/CGGE

---

**🎯 Comece aqui**: [docs/01-README.md](docs/01-README.md)

