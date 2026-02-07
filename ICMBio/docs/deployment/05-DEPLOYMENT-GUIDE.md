# 05 - Guia de Implantação - Componentes PCF e Soluções Power Platform

> **Projeto**: ICMBio GovBR Component Library  
> **Unidade**: Coordenação-Geral de Governança e Gestão Estratégica (CGGE)  
> **Versão**: 2.0  
> **Última Atualização**: 07/02/2026

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Pré-requisitos](#pré-requisitos)
3. [Compilação e Build](#compilação-e-build)
4. [Empacotamento de Soluções](#empacotamento-de-soluções)
5. [Implantação no Power Platform](#implantação-no-power-platform)
6. [Testes com Dados do SharePoint](#testes-com-dados-do-sharepoint)
7. [Testes e Validação](#testes-e-validação)
8. [Considerações de Performance e Sincronização](#considerações-de-performance-e-sincronização)
9. [Troubleshooting](#troubleshooting)
10. [Checklist de Implantação](#checklist-de-implantação)
11. [Próximas Versões](#proximas-versões)
12. [Referências](#referências)

---

## Visão Geral

Este guia descreve o processo completo de implantação dos componentes PCF desenvolvidos neste projeto em um ambiente Power Platform com **integração de dados via SharePoint**.

O projeto utiliza **listas do SharePoint** como estrutura de dados centralizada para os aplicativos Low Code do Power Apps, oferecendo:
- ✅ Acesso direto aos dados via Power Apps
- ✅ Sincronização automática
- ✅ Controle de permissões integrado
- ✅ Histórico e versioning nativo
- ✅ Integração com Microsoft 365

### Fluxo de Implantação Completo

```
┌──────────────────────────┐
│   Configurar SharePoint  │
│  - Criar listas          │
│  - Definir colunas       │
│  - Permissões            │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Desenvolver PCF         │
│  - TypeScript/HTML       │
│  - Testes locais         │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Compilar Componentes    │
│  - npm run build         │
│  - npm run lint          │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Conectar ao SharePoint  │
│  - Power Apps connector  │
│  - Vincular listas       │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Testar Integração       │
│  - Canvas/Model apps     │
│  - Dados do SharePoint   │
└────────────┬─────────────┘
             │
             ▼
┌──────────────────────────┐
│  Implantação Final       │
│  - Staging → Produção    │
│  - Backup SharePoint     │
└──────────────────────────┘
```

---

## Pré-requisitos

### Ambiente Local
- ✅ Node.js v24.13.0 ou superior
- ✅ .NET SDK 8.0.417+
- ✅ Power Platform CLI 1.52.1+
- ✅ Visual Studio Code

### Ambiente Cloud
- ✅ Acesso ao tenant Microsoft 365 do ICMBio
- ✅ Ambiente Power Platform provisioned (dev/staging/prod)
- ✅ Credenciais com permissão de administrador
- ✅ Connection à instância Dataverse
- ✅ Site SharePoint provisioned
- ✅ Permissão para criar/gerenciar listas no SharePoint
- ✅ Power Apps premium license (para componentes PCF avançados)

### Estrutura SharePoint Necessária

Antes de iniciar a implantação, certifique-se que existe:

```
SharePoint Site: https://icmbio.sharepoint.com/sites/govbr-components
│
├── 📋 Listas de Dados (a criar)
│   ├── UnidadesConservacao
│   ├── Biodiversidade
│   ├── ProjetosAtivos
│   └── EquipeResponsavel
│
├── 📁 Documentos
│   ├── Guias de Uso
│   └── Backups
│
└── 🔐 Permissões
    ├── Proprietários: Admin da CGGE
    ├── Membros: Desenvolvedores
    └── Visitantes: Usuários finais
```

---

## Configuração do SharePoint

### 1. Criar Site SharePoint

```
1. Acesse: https://admin.microsoft.com
2. Selecione: SharePoint Admin Center
3. Clique: "Create Site"
4. Preencha:
   - Site name: "GOV.BR Components"
   - Site address: /sites/govbr-components
   - Site owner: seu@icmbio.gov.br
   - Language: Português (Brasil)
5. Clique: "Next" → "Finish"
```

### 2. Criar Listas do SharePoint

Para cada tipo de dados, crie uma lista com a estrutura apropriada:

#### Lista: UnidadesConservacao

```powershell
Coluna          | Tipo              | Obrigatório | Descrição
────────────────┼───────────────────┼─────────────┼──────────────
Título          | Texto             | Sim         | Nome da UC
NomeOficial     | Texto (250 chars) | Sim         | Nome oficial
Tipo            | Opções            | Sim         | PN, RB, EE, APA
Area            | Número            | Não         | Área em hectares
Estado          | Opções            | Sim         | Estado brasileiro
Responsavel     | Pessoa            | Sim         | Servidor responsável
Status          | Opções            | Sim         | Ativa, Manutencao, Desativada
DataCriacao     | Data              | Sim         | Data de criação
Observacoes     | Múltiplas linhas  | Não         | Notas adicionais
```

**Command (PowerShell com PnP):**

```powershell
# Conectar ao SharePoint
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components -Interactive

# Criar lista
New-PnPList -Title "UnidadesConservacao" -Template GenericList

# Adicionar colunas
Add-PnPField -List "UnidadesConservacao" -DisplayName "NomeOficial" -InternalName "NomeOficial" -Type Text
Add-PnPField -List "UnidadesConservacao" -DisplayName "Tipo" -InternalName "Tipo" -Type Choice -Choices "Parque Nacional","Reserva Biológica","Estação Ecológica","APA"
Add-PnPField -List "UnidadesConservacao" -DisplayName "Area" -InternalName "Area" -Type Number
Add-PnPField -List "UnidadesConservacao" -DisplayName "Estado" -InternalName "Estado" -Type Choice -Choices "AC","AL","AP","AM","BA","CE","DF","ES","GO","MA","MT","MS","MG","PA","PB","PR","PE","PI","RJ","RN","RS","RO","RR","SC","SP","SE","TO"
Add-PnPField -List "UnidadesConservacao" -DisplayName "Responsavel" -InternalName "Responsavel" -Type User
Add-PnPField -List "UnidadesConservacao" -DisplayName "Status" -InternalName "Status" -Type Choice -Choices "Ativa","Manutencao","Desativada"
Add-PnPField -List "UnidadesConservacao" -DisplayName "Observacoes" -InternalName "Observacoes" -Type MultilineText
```

#### Lista: Biodiversidade

```powershell
Coluna          | Tipo              | Obrigatório | Descrição
────────────────┼───────────────────┼─────────────┼──────────────
Título          | Texto             | Sim         | Nome da espécie
NomeCientifico  | Texto             | Sim         | Nome científico
Categoria       | Opções            | Sim         | Fauna, Flora, Fungi
UnidadeConserv  | Lookup            | Sim         | Link para UnidadesConservacao
StatusConservacao | Opções          | Sim         | Crítico, Ameaçado, Vulnerável, Comum
PopulacaoEstimada | Número          | Não         | População estimada
DataAtualizacao | Data              | Sim         | Última atualização
Pesquisador     | Pessoa            | Não         | Responsável pesquisa
```

### 3. Configurar Permissões

```powershell
# Definir níveis de acesso
# Grupo: Administradores CGGE → Controle Total
# Grupo: Desenvolvedores Power Apps → Edição
# Grupo: Usuários finais → Leitura

# Script PowerShell
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components -Interactive

# Adicionar grupo com permissão
Add-PnPGroupMember -LoginName "CGGE-Desenvolvimento@icmbio.gov.br" -Group "Proprietários"

# Definir permissão em lista específica
Set-PnPListPermission -Identity "UnidadesConservacao" -AddRole "Edição" -Group "Desenvolvedores"
```

### 4. Backup e Versionamento

Configure backup automático:

```powershell
# Habilitar versionamento
Set-PnPList -Identity "UnidadesConservacao" -EnableVersioning $true -MajorVersions 100

# Habilitar lixeira (já padrão, mas pode validar)
Set-PnPTenantSite -Identity https://icmbio.sharepoint.com/sites/govbr-components -DisableFlows $false
```

---

## Compilação e Build

### 1. Preparar Ambiente Local

```powershell
# Navegar para a pasta de componentes
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\pcf-components

# Instalar/atualizar dependências
npm install

# Limpar builds anteriores
npm run clean
```

### 2. Compilar Componentes

```powershell
# Build padrão
npm run build

# Com verificação de lint
npm run lint
npm run build

# Build com watch (desenvolvimento)
npm start watch
```

**Resultado esperado:**
```
✓ Build succeeded
✓ All components compiled successfully
```

### 3. Validar Build

```powershell
# Verificar saída compilada
dir .\out\controls

# Resultado esperado:
# Mode                 LastWriteTime         Length Name
# ----                 -------------         ------ ----
# -a----         07/02/2026   10:30 AM       12345 ICMBio.GovBrButton.0.0.1.0.zip
```

---

## Empacotamento de Soluções

### 1. Estrutura de Solução

A solução Power Platform está em:
```
solutions/
├── ICMBioGovBRComponentLibrary/
│   ├── ICMBioGovBRComponentLibrary.cdsproj
│   └── src/
│       ├── Other/
│       │   ├── Solution.xml        # Metadados da solução
│       │   ├── Customizations.xml  # Customizações (vazio por enquanto)
│       │   └── Relationships.xml   # Relacionamentos (vazio)
```

### 2. Compilar Solução Power Platform

```powershell
# Navegar para a pasta da solução
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\solutions\ICMBioGovBRComponentLibrary

# Restaurar pacotes NuGet
dotnet restore

# Build da solução (cria .zip)
dotnet build --configuration Release

# Resultado:
# ✓ Build succeeded in X.XXs
```

### 3. Saída do Build

O arquivo empacotado será gerado em:
```
C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\solutions\ICMBioGovBRComponentLibrary\bin\Release\
└── ICMBioGovBRComponentLibrary.zip (solução managed ou unmanaged)
```

---

## Implantação no Power Platform

### 1. Conectar ao Environment

```powershell
# Login na Power Platform
pac auth create --url https://seu-ambiente.crm2.dynamics.com

# Listar ambientes disponíveis
pac env list

# Selecionar ambiente (se necessário)
pac env select --environment <GUID-do-ambiente>
```

### 2. Conectar ao SharePoint via Power Apps

#### Passo 1: Adicionar Conexão SharePoint

No Power Apps Studio (Canvas ou Model-driven):

```
1. Clique em "Data" (lado esquerdo)
2. Clique em "Add data source"
3. Procure por "SharePoint"
4. Selecione o site: "https://icmbio.sharepoint.com/sites/govbr-components"
5. Selecione a lista: "UnidadesConservacao"
6. Clique em "Connect"
```

#### Passo 2: Configurar Dados no App

**Canvas App exemplo:**

```powershell
# No Power Fx (fórmula do Power Apps)

// Carregar dados da lista
OnVisible = ClearCollect(
    UnidadesConservacao,
    'UnidadesConservacao (1)'
);

// Filtrar por estado
FilteredList = Filter(
    UnidadesConservacao,
    Estado = SelectEstado.Value
);

// Detectar mudanças
OnChange = Patch(
    'UnidadesConservacao (1)',
    ThisItem,
    ThisItem
);
```

**Model-Driven App exemplo:**

```
1. Abra o Solution
2. Crie uma tabela que referencia a lista SharePoint
3. Adicione colunas mapeadas para colunas SharePoint
4. Configure formulários para exibir dados
5. Use componentes PCF para UI customizada
```

#### Passo 3: Vincular Componentes PCF aos Dados

No formulário da Canvas App ou Model-Driven App:

```powershell
# GovBrButton vinculado à ação de salvar
OnSelect = Patch(
    'UnidadesConservacao (1)',
    Defaults('UnidadesConservacao (1)'),
    {
        Title: InputNome.Value,
        NomeOficial: InputNomeOficial.Value,
        Tipo: SelectTipo.Value,
        Area: Value(InputArea.Value),
        Estado: SelectEstado.Value,
        Responsavel: SelectResponsavel.Value,
        Status: "Ativa",
        DataCriacao: Today()
    }
);
Notify("Unidade criada com sucesso!", NotificationType.Success);
```

### 2. Importar Solução

#### Opção A: Via Power Platform CLI (Recomendado)

```powershell
# Navegar para pasta da solução
cd C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\solutions\ICMBioGovBRComponentLibrary

# Importar solução
pac solution import --path .\bin\Release\ICMBioGovBRComponentLibrary.zip

# Aguardar conclusão (pode levar alguns minutos)
```

#### Opção B: Via Power Apps Portal

1. Acesse: https://make.powerapps.com
2. Selecione o ambiente (dev)
3. Clique em **Solutions** → **Import solution**
4. Escolha o arquivo `.zip` compilado
5. Clique em **Next** e **Import**
6. Aguarde a conclusão

### 3. Validar Importação

```powershell
# Listar soluções importadas
pac solution list

# Resultado esperado:
# SolutionUniqueName                Version    Managed
# --------------------------------- ---------- -------
# ICMBioGovBRComponentLibrary       1.0.0.0    No
```

---

## Testes com Dados do SharePoint

### 1. Validar Conexão com SharePoint

```powershell
# Verificar permissões na lista
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components
Get-PnPListPermissions -Identity "UnidadesConservacao"

# Resultado esperado: seu usuário com permissões Edit ou Admin
# O comando listará permissões por usuário/grupo
```

### 2. Carregar Dados de Teste

```powershell
# Criar registros de teste para UnidadesConservacao
$testData = @(
    @{
        Title = "Floresta Nacional de Brasília"
        NomeOficial = "Floresta Nacional de Brasília"
        Tipo = "FN"
        Estado = "DF"
        Area = 9932
        Status = "Ativa"
        DataCriacao = (Get-Date)
    },
    @{
        Title = "Parque Nacional da Chapada dos Veadeiros"
        NomeOficial = "Parque Nacional da Chapada dos Veadeiros"
        Tipo = "PN"
        Estado = "GO"
        Area = 65514
        Status = "Ativa"
        DataCriacao = (Get-Date)
    },
    @{
        Title = "Reserva Biológica da Contagem"
        NomeOficial = "Reserva Biológica da Contagem"
        Tipo = "RB"
        Estado = "MG"
        Area = 3634
        Status = "Ativa"
        DataCriacao = (Get-Date)
    }
)

foreach ($item in $testData) {
    Add-PnPListItem -List "UnidadesConservacao" -Values $item | Out-Null
}

Write-Host "✓ 3 registros de teste adicionados com sucesso"
```

### 3. Teste no Power Apps Canvas

**Passo 1: Criar Canvas App de Teste**

1. Acesse: https://make.powerapps.com
2. **Create** → **Canvas app from blank**
3. Clique em **Data** (lado esquerdo)
4. **Add data source** → **SharePoint**
5. Selecione: `https://icmbio.sharepoint.com/sites/govbr-components`
6. Selecione a lista: `UnidadesConservacao`

**Passo 2: Adicionar Galeria de Dados**

```powershell
# Power Fx (no componente Gallery)

// Carregar dados
Items = 'UnidadesConservacao'

// Na primeira célula da galeria:
Title1.Text = ThisItem.Title
Subtitle1.Text = ThisItem.Tipo & " - " & ThisItem.Estado
```

**Passo 3: Adicionar Controle de Filtro**

```powershell
# Dropdown para filtrar por estado
Items = ["DF", "GO", "MG", "SP", "RJ"]

# Gallery (atualizada para filtrar)
Items = Filter(
    'UnidadesConservacao',
    Estado = Dropdown1.Value
)
```

**Passo 4: Adicionar Componente GovBrButton**

```powershell
# Inserir componente PCF
Insert → Custom → GovBrButton

# Configurar propriedades
buttonText = "Editar"
buttonType = "secondary"

# OnSelect (ao clicar)
OnSelect = Navigate(
    EditScreen,
    ScreenTransition.Fade,
    {SelectedItem: Gallery1.Selected}
)
```

**Passo 5: Testar Fluxo Completo**

- [x] Galeria carrega dados do SharePoint
- [x] Dropdown filtra por estado
- [x] GovBrButton aparece em cada item
- [x] Clique no botão navega para tela de edição
- [x] Alterações salvam de volta ao SharePoint

### 4. Teste no Power Apps Model-Driven

Para Model-Driven Apps com dados do SharePoint:

```powershell
# 1. Criar tabela no Dataverse que referencia SharePoint
# (Power Apps Console)
New-CdsTable -DisplayName "Unidades de Conservação" `
    -SchemaName "new_unidadeconservacao"

# 2. Mapear colunas para lista SharePoint
# - new_nomeeoficial → NomeOficial
# - new_tipo → Tipo
# - new_estado → Estado
# - new_area → Area

# 3. Configurar fluxo Power Automate
# Trigger: Item created/updated em UnidadesConservacao
# Action: Create/Update record em new_unidadeconservacao
```

### 5. Verificar Sincronização

```powershell
# Após fazer alterações no Power Apps, validar no SharePoint
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components

# Listar itens da lista
Get-PnPListItem -List "UnidadesConservacao" -PageSize 100 | 
    Select Title, Tipo, Estado, Area, Modified | 
    Format-Table

# Tempo típico de sincronização:
# - Power Apps Canvas → SharePoint: < 1 segundo (direto)
# - Power Apps Model-Driven → SharePoint (via Flow): 5-30 segundos
```

---

## Testes e Validação

### 1. Testar Componentes em Model-Driven App

1. Acesse: https://make.powerapps.com
2. **Create** → **Model-driven app from blank**
3. Crie uma nova tabela de teste
4. Adicione um formulário
5. Clique em **Edit in form designer**
6. Arraste um campo
7. Na barra de propriedades, em **Component**, selecione **GovBrButton**
8. Configure as propriedades:
   - **Text Field**: escolha o campo que conterá o texto
   - **Button Type**: primary/secondary/tertiary
9. **Save** e **Publish**

### 2. Testar Componentes em Canvas App

1. **Create** → **Canvas app**
2. **Insert** → **Custom** → **GovBrButton**
3. Defina as propriedades via Power Fx:
   ```powershell
   Button1.Text = "Salvar"
   Button1.ButtonType = "primary"
   ```
4. Configure ações de clique (OnSelect)

### 3. Validações Funcionais

- [ ] Botão renderiza corretamente
- [ ] CSS do GOV.BR carrega
- [ ] Eventos de clique funcionam
- [ ] Tipos (primary/secondary/tertiary) aplicam estilos corretos
- [ ] Responsividade em mobile
- [ ] Acessibilidade (WCAG 2.1 AA)
- [ ] **Integração SharePoint**: Dados carregam da lista
- [ ] **Sincronização**: Alterações aparecem no SharePoint
- [ ] **Performance**: App não trava com dados grandes (>1000 items)
- [ ] **Permissões**: Apenas usuários autorizados veem dados

---

## Considerações de Performance e Sincronização

### 1. Otimizações para Grandes Datasets

**Problema**: Com muitas unidades (>10.000), a galeria fica lenta.

**Solução - Paginação**:

```powershell
# No Canvas App, limitar dados carregados
Items = FirstN(
    Filter(
        'UnidadesConservacao',
        Estado = SelectEstado.Value
    ),
    100  // Carregar apenas 100 por vez
)

// Botão "Carregar Mais"
OnSelect = Set(
    varOffset,
    varOffset + 100
);
Notify("Carregando mais registros...", NotificationType.Information)
```

**Solução - Busca Otimizada**:

```powershell
// Input de busca por estado (Choice field)
Combo_Estado.Items = Distinct(
    'UnidadesConservacao',
    Estado
)

// Filtrar apenas por critérios selecionados
Items = Filter(
    'UnidadesConservacao',
    (IsBlank(SelectEstado.Value) OR Estado = SelectEstado.Value)
)
```

### 2. Gerenciar Atualizações e Conflitos

```powershell
# Estrutura para evitar conflitos de edição
OnVisible = Set(varLastSync, Now())

// Verificar se alguém alterou o registro
OnSelect = If(
    Modified > varLastSync,
    Notify("Aviso: Outro usuário atualizou este registro!", NotificationType.Warning),
    Patch(...)
)
```

### 3. Monitorar Sincronização com Power Automate

Criar um fluxo para monitorar sincronização:

```
Trigger: Quando um item é criado ou modificado (SharePoint)
        ↓
Action 1: Registrar timestamp em log
Action 2: Sincronizar com Dataverse (se necessário)
Action 3: Notificar via Teams se houve erro
        ↓
Resultado: Rastreamento completo de mudanças
```

---

## Troubleshooting

## Troubleshooting

### Problemas Gerais

#### Problema: "Solution import failed"
**Causa**: Conflito com solução anterior ou dependências não atendidas.

**Solução**:
```powershell
# Opção 1: Remover solução anterior
pac solution delete --solution-name ICMBioGovBRComponentLibrary

# Opção 2: Reimportar como managed
pac solution import --path .\bin\Release\ICMBioGovBRComponentLibrary.zip --managed
```

#### Problema: Componente não aparece em "Custom"
**Causa**: Componente não foi publicado ou há erro na publicação.

**Solução**:
1. Recompile: `npm run rebuild`
2. Reempacode: `dotnet build --configuration Release`
3. Reimporte a solução
4. Aguarde 5-10 minutos para cache do Power Apps atualizar

#### Problema: CSS GOV.BR não carrega em Power Apps
**Causa**: CORS ou CSP bloqueando CDN.

**Solução**:
- Use estilos inline em vez de CSS externo
- Contacte o admin do Power Platform para liberar CDN
- Use repositório interno para arquivos estáticos

#### Problema: "dotnet not recognized"
**Causa**: .NET SDK não instalado ou PATH não configurado.

**Solução**:
```powershell
# Verificar instalação
dotnet --version

# Se não funcionar, reinstalar:
# https://dotnet.microsoft.com/download/dotnet/8.0
```

### Problemas de Integração SharePoint

#### Problema: "A lista não aparece ao conectar"
**Causa**: 
- Permissões insuficientes
- Lista não existe no site
- Autenticação expirou

**Solução**:
```powershell
# 1. Validar que a lista existe
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components
Get-PnPList | Select Title

# 2. Validar permissões do usuário
Get-PnPTenantSite -Identity https://icmbio.sharepoint.com/sites/govbr-components | 
    Select Owner, StorageQuota

# 3. Re-autenticar no Power Apps
# - Sair de Data → Remove todas as conexões SharePoint
# - Entrar novamente e reconectar
```

#### Problema: "Erro ao salvar em SharePoint: Access Denied"
**Causa**: Usuário não tem permissão para editar.

**Solução**:
```powershell
# Adicionar grupo ou usuário à lista
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components

# Opção 1: Adicionar usuário a grupo existente
Add-PnPGroupMember -LoginName usuario@icmbio.onmicrosoft.com -Group "Proprietários"

# Opção 2: Dar permissão direto na lista
Set-PnPListPermission -Identity "UnidadesConservacao" -Group "Proprietários" -AddRole "Edit"
```

#### Problema: "Dados não sincronizam entre Canvas App e SharePoint"
**Causa**:
- Cache não foi atualizado
- Conexão intermitente
- Mudanças não foram salvas corretamente

**Solução**:
```powershell
# 1. Aguarde alguns segundos e recarregue a galeria
Refresh(Gallery1)

# 2. Forçar sincronização
OnSelect = Refresh('UnidadesConservacao');
            Notify("Dados recarregados", NotificationType.Success)

# 3. Verificar no SharePoint se dados foram realmente salvos
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components
Get-PnPListItem -List "UnidadesConservacao" -PageSize 100 | Select Title, Modified
```

#### Problema: "Timeout ao carregar dados do SharePoint"
**Causa**: 
- Muitos registros (>5000)
- Rede lenta
- SharePoint offline

**Solução**:
```powershell
# 1. Implementar paginação (veja seção Performance)
Items = FirstN(
    'UnidadesConservacao',
    50  // Carregar apenas 50 por vez
)

# 2. Verificar saúde do SharePoint
Test-PnPSiteConnection -Url https://icmbio.sharepoint.com/sites/govbr-components

# 3. Aumentar timeout (se aplicável via administrativo)
```

#### Problema: "Coluna Choice não exibe opções corretamente"
**Causa**: Valores da coluna Choice não estão sincronizados entre componente e SharePoint.

**Solução**:
```powershell
# Validar opções na lista
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components

# Listar valores da coluna
$field = Get-PnPField -List "UnidadesConservacao" -Identity "Tipo"
$field.Choices

# Se vazio ou incorreto, recriar coluna:
Remove-PnPField -List "UnidadesConservacao" -Identity "Tipo" -Force
Add-PnPField -List "UnidadesConservacao" \
    -DisplayName "Tipo" \
    -Type Choice \
    -Choices @("PN", "RB", "EE", "APA", "FN")
```

#### Problema: "Permissão de backup: não consigo acessar versões antigas"
**Causa**: Versionamento não ativado ou usuário sem permissão.

**Solução**:
```powershell
# Habilitar versionamento
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components
Set-PnPList -Identity "UnidadesConservacao" -EnableVersioning $true

# Dar permissão para ver histórico
Set-PnPListPermission -Identity "UnidadesConservacao" \
    -Group "Leitores" \
    -AddRole "View" \
    -Remove $false
```

---

## Checklist de Implantação

- [ ] Código desenvolvido e testado localmente
- [ ] `npm run build` executado com sucesso
- [ ] `npm run lint` sem erros
- [ ] Solution compilada: `dotnet build --configuration Release`
- [ ] Arquivo `.zip` gerado em `bin/Release/`
- [ ] Conexão ao ambiente Power Platform: `pac auth create`
- [ ] Solução importada: `pac solution import`
- [ ] **SharePoint**:
  - [ ] Listas criadas com estrutura correta
  - [ ] Colunas definidas e validadas
  - [ ] Permissões configuradas
  - [ ] Versionamento ativado
  - [ ] Testes com dados de teste
- [ ] **Power Apps**:
  - [ ] Conexão ao SharePoint funciona
  - [ ] Dados carregam corretamente
  - [ ] Componente PCF renderiza
  - [ ] Sincronização bidirecional validada
- [ ] Testes funcionais passando
- [ ] Documentação atualizada
- [ ] Changelog registrado

---

## Proximas Versões

Para próximas versões, incrementar:

1. **Arquivo**: `ICMBioGovBRComponentLibrary.cdsproj`
   ```xml
   <Version>1.0.1</Version>
   ```

2. **Manifest**: Cada componente `ControlManifest.Input.xml`
   ```xml
   version="1.0.1"
   ```

3. **Lançamento de versão** (semver):
   - `1.0.0` → `1.0.1` (patch - correções)
   - `1.0.0` → `1.1.0` (minor - novas features)
   - `1.0.0` → `2.0.0` (major - breaking changes)

---

## Referências

- **Power Platform CLI**: https://learn.microsoft.com/pt-br/power-platform/developer/cli/introduction
- **Solution Packager**: https://learn.microsoft.com/pt-br/power-platform/alm/solution-packager-tool
- **PCF Deployment**: https://learn.microsoft.com/pt-br/power-apps/developer/component-framework/get-powerapps-cli
- **SharePoint REST API**: https://learn.microsoft.com/pt-br/sharepoint/dev/api/rest/sharepoint-rest-quickstart
- **Power Fx**: https://learn.microsoft.com/pt-br/power-platform/power-fx/overview
- **PnP PowerShell**: https://pnp.github.io/powershell/

---

## Suporte

Para dúvidas ou problemas:
- **Unidade**: CGGE/ICMBio
- **Documentação**: C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\docs\
- **Guia Atualizado**: 07/02/2026
- **Email Suporte**: cgge@icmbio.gov.br
