📘 SETUP-GUIDE.md
Markdown
# Guia de Configuração de Ambiente de Desenvolvimento - ICMBio

> **Projeto**: ICMBio GovBR Component Library  
> **Unidade**: Coordenação-Geral de Governança e Gestão Estratégica (CGGE)  
> **Versão**: 1.0  
> **Última Atualização**: 31/01/2026

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Instalação das Ferramentas](#instalação-das-ferramentas)
4. [Configuração do GOV.BR Design System](#configuração-do-govbr-design-system)
5. [Power Apps Component Framework (PCF)](#power-apps-component-framework-pcf)
6. [Criando Seu Primeiro Componente](#criando-seu-primeiro-componente)
7. [Estrutura de Projeto](#estrutura-de-projeto)
8. [Troubleshooting](#troubleshooting)
9. [Recursos Adicionais](#recursos-adicionais)

---

## Visão Geral

Este guia fornece instruções passo a passo para configurar o ambiente de desenvolvimento necessário para criar componentes PCF (Power Apps Component Framework) integrados com o Design System do Governo Federal (GOV.BR DS) para uso em aplicações Power Platform do ICMBio.

### Público-Alvo

- Desenvolvedores iniciantes em Power Platform
- Servidores do ICMBio da CGGE
- Equipe técnica sem experiência prévia em programação

### O Que Você Vai Configurar

- ✅ Node.js e npm (gerenciamento de pacotes JavaScript)
- ✅ Visual Studio Code (editor de código)
- ✅ Power Platform CLI (ferramentas de linha de comando)
- ✅ .NET SDK (compilação de soluções)
- ✅ Git (controle de versão - opcional)
- ✅ GOV.BR Design System (biblioteca de componentes visuais)

---

## Pré-requisitos

### Requisitos de Sistema

| Componente | Requisito Mínimo | Recomendado |
|------------|------------------|-------------|
| **Sistema Operacional** | Windows 10 | Windows 11 |
| **RAM** | 8 GB | 16 GB |
| **Espaço em Disco** | 5 GB livres | 10 GB livres |
| **Processador** | Dual-core | Quad-core |
| **Conexão Internet** | Obrigatória | Banda larga |

### Permissões Necessárias

- ✅ Permissão de administrador local (para instalação de software)
- ✅ Acesso ao ambiente Power Platform do ICMBio
- ✅ Conta Microsoft/Office 365 institucional

---

## Instalação das Ferramentas

### 1. Node.js (LTS)

O Node.js é fundamental para executar ferramentas JavaScript e gerenciar dependências.

#### Passo a Passo:

**1.1. Download**

1. Acesse: [https://nodejs.org/](https://nodejs.org/)
2. Clique no botão **"LTS"** (Long-Term Support)
3. Baixe o instalador para Windows (`.msi`)

**1.2. Instalação**

1. Execute o arquivo baixado (`node-vXX.X.X-x64.msi`)
2. Na tela de boas-vindas, clique em **"Next"**
3. Aceite os termos de licença
4. **IMPORTANTE**: Mantenha o caminho de instalação padrão: `C:\Program Files\nodejs`
5. Na tela "Custom Setup":
   - ✅ Marque **"Add to PATH"**
   - ✅ Marque **"npm package manager"**
6. Na tela "Tools for Native Modules":
   - ✅ Marque **"Automatically install the necessary tools"** (se disponível)
7. Clique em **"Install"**
8. Aguarde a conclusão
9. Clique em **"Finish"**

**1.3. Verificação**

Abra o **PowerShell** (pressione `Win + X` e selecione "Windows PowerShell") e execute:

```powershell
node --version
npm --version
Resultado Esperado:

Code
v24.x.x (ou superior)
11.x.x (ou superior)
⚠️ Troubleshooting
Problema: "npm: The term 'npm' is not recognized"

Solução: Configure a política de execução do PowerShell:

Abra PowerShell como Administrador
Execute:
PowerShell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
Digite S e pressione Enter
Feche e reabra o PowerShell
2. Visual Studio Code
Editor de código recomendado pela Microsoft para desenvolvimento PCF.

Passo a Passo:
2.1. Download

Acesse: https://code.visualstudio.com/
Clique em "Download for Windows"
2.2. Instalação

Execute o instalador (VSCodeSetup-x64-X.XX.X.exe)
Aceite o acordo de licença
IMPORTANTE: Na tela "Selecionar Tarefas Adicionais", marque:
✅ "Adicionar ao PATH" (Add to PATH)
✅ "Criar um ícone na Área de Trabalho"
✅ "Adicionar ação 'Abrir com Code' no menu de contexto"
✅ "Registrar Code como editor para tipos de arquivo compatíveis"
Clique em "Instalar"
Marque "Executar o Visual Studio Code"
Clique em "Concluir"
2.3. Verificação

No PowerShell, execute:

PowerShell
code --version
Resultado Esperado:

Code
1.108.x
xxxxxxxxxxxx
x64
2.4. Extensões Essenciais

Após abrir o VS Code:

Pressione Ctrl + Shift + X (abre painel de extensões)
Instale as seguintes extensões:
Extensão	Nome Exato	Função
Power Platform Tools	microsoft-IsvExpTools.powerplatform-vscode	Ferramentas PCF
ESLint	dbaeumer.vscode-eslint	Validação de código
Prettier	esbenp.prettier-vscode	Formatação automática
GitLens	eamodio.gitlens	Controle de versão
Portuguese Language Pack	MS-CEINTL.vscode-language-pack-pt-BR	Interface em português
Como instalar: Digite o nome na barra de pesquisa → Clique em "Install"

3. .NET SDK
Necessário para compilar e empacotar componentes PCF em soluções Power Platform.

Passo a Passo:
3.1. Download

Acesse: https://dotnet.microsoft.com/download/dotnet/8.0
Na seção .NET 8.0 SDK, clique em "x64" (Windows)
3.2. Instalação

Execute o instalador (dotnet-sdk-8.0.XXX-win-x64.exe)
A instalação é automática
Aguarde a conclusão
3.3. Verificação

No PowerShell:

PowerShell
dotnet --version
Resultado Esperado:

Code
8.0.xxx
4. Power Platform CLI
Ferramenta oficial Microsoft para criar, compilar e gerenciar componentes PCF.

Passo a Passo:
Opção A: Via VS Code Extension (Recomendado para Iniciantes)

Abra o Visual Studio Code
Pressione Ctrl + Shift + X
Pesquise: "Power Platform Tools"
Clique em "Install" na extensão da Microsoft (publisher: microsoft-IsvExpTools)
Aguarde a instalação completar
Opção B: Via npm (Alternativa)

No PowerShell:

PowerShell
npm install -g @microsoft/powerplatform-cli
4.1. Verificação

No PowerShell:

PowerShell
pac
Resultado Esperado:

Code
Microsoft PowerPlatform CLI
Version: 1.52.x+xxxxx
Online documentation: https://aka.ms/PowerPlatformCLI
...
5. Git (Opcional, mas Recomendado)
Controle de versão para seus projetos.

Passo a Passo:
5.1. Download

Acesse: https://git-scm.com/download/win
O download inicia automaticamente
5.2. Instalação

Execute o instalador (Git-X.XX.X-64-bit.exe)
Telas importantes:
"Adjusting your PATH environment": Selecione "Git from the command line and also from 3rd-party software" ✅
"Choosing the default editor": Selecione "Use Visual Studio Code as Git's default editor" ✅
"Configuring line ending conversions": Mantenha "Checkout Windows-style, commit Unix-style line endings"
Mantenha as demais opções padrão
Clique em "Install"
5.3. Configuração Inicial

No PowerShell, configure suas credenciais:

PowerShell
git config --global user.name "Seu Nome"
git config --global user.email "seu.email@icmbio.gov.br"
5.4. Verificação

PowerShell
git --version
Resultado Esperado:

Code
git version 2.xx.x
Configuração do GOV.BR Design System
Agora vamos configurar a biblioteca de componentes visuais do Governo Federal.

1. Criar Estrutura de Pastas
PowerShell
# Criar pasta raiz dos projetos ICMBio
New-Item -ItemType Directory -Path "C:\Projetos\ICMBio\01-GovBR-ComponentLibrary" -Force

# Navegar para a pasta
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary

# Criar subpastas
New-Item -ItemType Directory -Path ".\govbr-ds-core" -Force
New-Item -ItemType Directory -Path ".\pcf-components" -Force
New-Item -ItemType Directory -Path ".\solutions" -Force
New-Item -ItemType Directory -Path ".\docs" -Force
Estrutura criada:

Code
C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\
├── govbr-ds-core/       # Testes e referência do GOV.BR DS
├── pcf-components/      # Componentes PCF
├── solutions/           # Soluções Power Platform
└── docs/                # Documentação
2. Instalar GOV.BR Design System
PowerShell
# Navegar para a pasta de testes
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\govbr-ds-core

# Inicializar projeto Node.js
npm init -y

# Instalar biblioteca oficial GOV.BR DS
npm install --save @govbr-ds/core
O que foi instalado:

@govbr-ds/core (versão 3.7.0 ou superior)
Estilos CSS padronizados
Scripts JavaScript dos componentes
Recursos visuais (ícones, fontes)
3. Criar Página de Demonstração
Crie um arquivo index.html para testar os componentes:

PowerShell
code index.html
Cole o seguinte conteúdo:

HTML
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GOV.BR DS - ICMBio - Demonstração de Componentes</title>
    
    <!-- Fontes GOV.BR -->
    <link href="https://fonts.cdnfonts.com/css/rawline" rel="stylesheet" />
    <link href="https://fonts.googleapis.com/css?family=Raleway:300,400,500,600,700,800,900&display=swap" rel="stylesheet" />
    
    <!-- Font Awesome (ícones) -->
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.11.2/css/all.min.css" rel="stylesheet" />
    
    <!-- Estilos GOV.BR DS -->
    <link rel="stylesheet" href="node_modules/@govbr-ds/core/dist/core.min.css">
    
    <style>
        body { background-color: #f8f9fa; padding: 2rem; }
        .demo-section { 
            background: white; 
            padding: 2rem; 
            margin-bottom: 2rem; 
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
    </style>
</head>
<body>
    <!-- Header GOV.BR -->
    <div class="br-header">
        <div class="container-lg">
            <div class="header-top">
                <div class="header-logo">
                    <img src="https://www.gov.br/++theme++padrao_govbr/img/govbr-logo-large.png" 
                         alt="Gov.br" style="max-height: 48px;">
                    <div class="header-sign">ICMBio - CGGE</div>
                </div>
            </div>
        </div>
    </div>

    <!-- Conteúdo Principal -->
    <main class="container-lg mt-5">
        <h1 class="mb-4">Biblioteca de Componentes GOV.BR - ICMBio</h1>
        <p class="lead mb-5">Demonstração dos componentes do Design System do Governo Federal</p>
        
        <!-- Botões -->
        <section class="demo-section">
            <h2 class="mb-3">Botões</h2>
            <button class="br-button primary mr-2" type="button">Primário</button>
            <button class="br-button secondary mr-2" type="button">Secundário</button>
            <button class="br-button" type="button">Padrão</button>
        </section>

        <!-- Cards -->
        <section class="demo-section">
            <h2 class="mb-3">Cards</h2>
            <div class="br-card">
                <div class="card-header">
                    <span class="br-tag primary">Unidade de Conservação</span>
                </div>
                <div class="card-content">
                    <h3>Parque Nacional da Tijuca</h3>
                    <p>Uma das maiores florestas urbanas do mundo.</p>
                </div>
            </div>
        </section>

        <!-- Formulários -->
        <section class="demo-section">
            <h2 class="mb-3">Campos de Formulário</h2>
            <div class="br-input mb-3">
                <label for="input-nome">Nome da Unidade</label>
                <input id="input-nome" type="text" placeholder="Digite o nome"/>
            </div>
            
            <div class="br-select mb-3">
                <label for="select-tipo">Tipo de Unidade</label>
                <select id="select-tipo">
                    <option value="">Selecione...</option>
                    <option value="pn">Parque Nacional</option>
                    <option value="rb">Reserva Biológica</option>
                </select>
            </div>
        </section>

        <!-- Mensagens -->
        <section class="demo-section">
            <h2 class="mb-3">Mensagens de Feedback</h2>
            
            <div class="br-message success mb-3">
                <div class="icon"><i class="fas fa-check-circle fa-lg"></i></div>
                <div class="content">
                    <span class="message-title">Sucesso!</span>
                    <span class="message-body">Dados salvos com sucesso.</span>
                </div>
            </div>
            
            <div class="br-message warning mb-3">
                <div class="icon"><i class="fas fa-exclamation-triangle fa-lg"></i></div>
                <div class="content">
                    <span class="message-title">Atenção</span>
                    <span class="message-body">Alguns campos obrigatórios não foram preenchidos.</span>
                </div>
            </div>
        </section>
    </main>
    
    <!-- Scripts GOV.BR DS -->
    <script type="module" src="node_modules/@govbr-ds/core/dist/core.min.js"></script>
</body>
</html>
Salve o arquivo (Ctrl + S).

4. Testar Localmente
4.1. Instalar Servidor HTTP Local

PowerShell
npm install -g http-server
4.2. Iniciar Servidor

PowerShell
http-server
4.3. Visualizar no Navegador

Abra seu navegador e acesse:

Code
http://localhost:8080
Você deve ver:

✅ Header com logo GOV.BR e "ICMBio - CGGE"
✅ Botões com estilos padronizados
✅ Cards informativos
✅ Campos de formulário
✅ Mensagens de feedback
Power Apps Component Framework (PCF)
O Que é PCF?
O Power Apps Component Framework (PCF) permite criar componentes personalizados reutilizáveis para Power Apps usando TypeScript, HTML e CSS.

Benefícios:

✅ Substituir controles nativos por componentes customizados
✅ Integrar bibliotecas JavaScript externas (como GOV.BR DS)
✅ Criar padrão visual consistente
✅ Reutilizar componentes em diferentes apps
Arquitetura de um Componente PCF
Code
GovBrButton/
├── ControlManifest.Input.xml    # Configuração do componente
├── index.ts                     # Lógica TypeScript
├── package.json                 # Dependências
├── tsconfig.json                # Configuração TypeScript
├── generated/                   # Tipos gerados automaticamente
│   └── ManifestTypes.d.ts
└── node_modules/                # Bibliotecas instaladas
Ciclo de Vida:

init() - Inicialização do componente
updateView() - Atualização quando propriedades mudam
getOutputs() - Retorno de valores
destroy() - Limpeza ao destruir
Criando Seu Primeiro Componente
Vamos criar o componente GovBrButton - um botão seguindo o padrão GOV.BR.

1. Criar Componente
PowerShell
# Navegar para pasta de componentes
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\pcf-components

# Criar componente
pac pcf init --namespace ICMBio --name GovBrButton --template field

# Entrar na pasta criada
cd GovBrButton

# Instalar dependências
npm install

# Instalar GOV.BR DS
npm install --save @govbr-ds/core
Parâmetros:

--namespace ICMBio: Prefixo único para seus componentes
--name GovBrButton: Nome do componente
--template field: Tipo de componente (controle de campo)
2. Editar Manifest (Configuração)
Abra ControlManifest.Input.xml no VS Code:

PowerShell
code ControlManifest.Input.xml
Substitua todo o conteúdo por:

XML
<?xml version="1.0" encoding="utf-8" ?>
<manifest>
  <control namespace="ICMBio" constructor="GovBrButton" version="1.0.0" 
           display-name-key="Botão GOV.BR" 
           description-key="Botão padrão do Design System do Governo Federal" 
           control-type="standard">
    
    <property name="buttonText" 
              display-name-key="Texto do Botão" 
              description-key="Texto exibido no botão" 
              of-type="SingleLine.Text" 
              usage="bound" 
              required="true" />
    
    <property name="buttonType" 
              display-name-key="Tipo de Botão" 
              description-key="Estilo visual do botão" 
              of-type="Enum" 
              usage="input" 
              required="false">
      <value name="primary" display-name-key="Primário">primary</value>
      <value name="secondary" display-name-key="Secundário">secondary</value>
      <value name="tertiary" display-name-key="Terciário">tertiary</value>
    </property>
    
    <property name="onClick" 
              display-name-key="Ao Clicar" 
              description-key="Valor retornado quando clicado" 
              of-type="SingleLine.Text" 
              usage="output" />
    
    <resources>
      <code path="index.ts" order="1"/>
    </resources>
  </control>
</manifest>
Salve (Ctrl + S)

3. Implementar Lógica TypeScript
Abra index.ts:

PowerShell
code index.ts
Substitua todo o conteúdo por:

TypeScript
import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class GovBrButton implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _button: HTMLButtonElement;
    private _notifyOutputChanged: () => void;
    private _clickValue: string;
    private _cssLoaded: boolean = false;

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._container = container;
        this._notifyOutputChanged = notifyOutputChanged;
        this._clickValue = "";

        // Carregar CSS do GOV.BR DS
        if (!this._cssLoaded) {
            this.loadGovBrCSS();
            this._cssLoaded = true;
        }

        // Criar container
        const wrapper = document.createElement("div");
        wrapper.style.fontFamily = "Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif";
        wrapper.style.display = "inline-block";

        // Criar botão com estilos GOV.BR
        this._button = document.createElement("button");
        this._button.className = "br-button primary";
        this._button.type = "button";
        this._button.style.cssText = `
            background-color: #1351b4;
            color: #fff;
            border: none;
            padding: 0.75rem 1.5rem;
            font-size: 1rem;
            font-weight: 600;
            border-radius: 100px;
            cursor: pointer;
            transition: all 0.3s ease;
            font-family: Rawline, sans-serif;
        `;
        
        // Efeitos de hover
        this._button.onmouseenter = () => {
            this._button.style.backgroundColor = "#0c326f";
            this._button.style.transform = "translateY(-2px)";
            this._button.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
        };
        
        this._button.onmouseleave = () => {
            const type = context.parameters.buttonType?.raw || "primary";
            this.applyButtonStyle(type);
            this._button.style.transform = "translateY(0)";
            this._button.style.boxShadow = "none";
        };

        this._button.textContent = context.parameters.buttonText.raw || "Clique aqui";
        this._button.addEventListener("click", this.onButtonClick.bind(this));
        
        wrapper.appendChild(this._button);
        this._container.appendChild(wrapper);
    }

    private loadGovBrCSS(): void {
        if (!document.querySelector('link[href*="govbr-ds"]')) {
            const cssLink = document.createElement("link");
            cssLink.rel = "stylesheet";
            cssLink.href = "https://cdn.jsdelivr.net/npm/@govbr-ds/core@latest/dist/core.min.css";
            document.head.appendChild(cssLink);
        }
    }

    private applyButtonStyle(type: string): void {
        switch(type) {
            case "secondary":
                this._button.style.backgroundColor = "#fff";
                this._button.style.color = "#1351b4";
                this._button.style.border = "2px solid #1351b4";
                break;
            case "tertiary":
                this._button.style.backgroundColor = "transparent";
                this._button.style.color = "#1351b4";
                this._button.style.border = "none";
                this._button.style.textDecoration = "underline";
                break;
            default: // primary
                this._button.style.backgroundColor = "#1351b4";
                this._button.style.color = "#fff";
                this._button.style.border = "none";
        }
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._button.textContent = context.parameters.buttonText.raw || "Clique aqui";
        const buttonType = context.parameters.buttonType?.raw || "primary";
        this._button.className = `br-button ${buttonType}`;
        this.applyButtonStyle(buttonType);
    }

    private onButtonClick(): void {
        this._clickValue = new Date().toISOString();
        console.log("Botão GOV.BR clicado:", this._clickValue);
        this._notifyOutputChanged();
    }

    public getOutputs(): IOutputs {
        return {
            onClick: this._clickValue
        };
    }

    public destroy(): void {
        this._button.removeEventListener("click", this.onButtonClick);
    }
}
Salve (Ctrl + S)

4. Compilar o Componente
PowerShell
npm run build
Resultado esperado:

Code
✓ Build succeeded
[build] Compiled successfully
5. Testar Localmente
PowerShell
npm start watch
O que acontece:

Abre navegador automaticamente
Mostra "Test Harness" (ambiente de teste)
Permite alterar propriedades interativamente
Hot reload automático ao editar código
No Test Harness, você pode:

Alterar o texto do botão (Data Inputs → buttonText)
Trocar o tipo (primary, secondary, tertiary)
Clicar no botão e ver o timestamp no campo "onClick"
Estrutura de Projeto
Sua estrutura final deve estar assim:

Code
C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\
│
├── docs/
│   ├── SETUP-GUIDE.md           ← Você está aqui
│   ├── COMPONENT-CATALOG.md
│   └── DEPLOYMENT-GUIDE.md
│
├── govbr-ds-core/
│   ├── node_modules/
│   ├── index.html               ← Página de demonstração
│   └── package.json
│
├── pcf-components/
│   └── GovBrButton/             ← Primeiro componente
│       ├── generated/
│       ├── node_modules/
│       ├── out/                 ← Gerado após build
│       ├── ControlManifest.Input.xml
│       ├── index.ts
│       ├── package.json
│       └── tsconfig.json
│
├── solutions/                   ← Próxima etapa
│
├── PROJECT-INFO.md
└── README.md
Troubleshooting
Problema: "npm : File cannot be loaded because running scripts is disabled"
Causa: Política de execução do PowerShell restritiva.

Solução:

PowerShell
# Executar PowerShell como Administrador
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
Problema: "pac: The term 'pac' is not recognized"
Causa: Power Platform CLI não instalado ou PATH não configurado.

Solução:

Reinstalar via VS Code Extension (Power Platform Tools)
OU instalar via npm: npm install -g @microsoft/powerplatform-cli
Reiniciar PowerShell
Problema: Build falha com erro "TS5083: Cannot read file tsconfig_base.json"
Causa: Estrutura de projeto incorreta (projeto PCF dentro de outro).

Solução:

Remover pasta do componente
Recriar executando pac pcf init APENAS na pasta pcf-components
NÃO executar pac pcf init dentro da pasta do componente
Problema: CSS do GOV.BR não carrega no Test Harness
Causa: CDN bloqueado ou carregamento assíncrono.

Solução: O código fornecido já usa estilos inline como fallback. Se persistir:

Pressione F12 no navegador
Vá na aba Console
Verifique erros de CORS/CSP
Use a versão do código com applyButtonStyle() que aplica estilos inline
Problema: "dotnet: The term 'dotnet' is not recognized"
Causa: .NET SDK não instalado ou PATH não configurado.

Solução:

Baixar e instalar .NET SDK 8.0
Reiniciar PowerShell
Verificar: dotnet --version
Recursos Adicionais
Documentação Oficial
Recurso	URL
Power Platform	https://learn.microsoft.com/pt-br/power-platform/
PCF Overview	https://learn.microsoft.com/pt-br/power-apps/developer/component-framework/overview
PCF API Reference	https://learn.microsoft.com/pt-br/power-apps/developer/component-framework/reference/
GOV.BR DS	https://www.gov.br/ds/
GOV.BR DS GitLab	https://gitlab.com/govbr-ds/bibliotecas/javascript/govbr-ds-core
@govbr-ds/core npm	https://www.npmjs.com/package/@govbr-ds/core
Comunidades
Power Platform Community: https://powerusers.microsoft.com/
Microsoft Learn - Power Platform: https://learn.microsoft.com/pt-br/training/powerplatform/
GitHub Copilot: Assistente AI para dúvidas de código
Próximos Passos
Após configurar seu ambiente com sucesso:

✅ Criar mais componentes (GovBrInput, GovBrCard, etc.)
✅ Empacotar em solução Power Platform
✅ Implantar no ambiente ICMBio
✅ Documentar componentes no catálogo
✅ Treinar equipe CGGE
✅ Iniciar Projeto 2 (Planejamento Estratégico)
✅ Iniciar Projeto 3 (Gestão de Riscos)
Suporte
Para dúvidas ou problemas:

Unidade: CGGE/ICMBio
Email: [email institucional]
Documentação: C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\docs\
Guia elaborado por: Coordenação-Geral de Governança e Gestão Estratégica - ICMBio
Versão: 1.0
Data: 31/01/2026

Code

---

## 📝 Como Usar Este Guia

**Para salvar no arquivo:**

```powershell
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\docs
code SETUP-GUIDE.md