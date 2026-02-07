# 04 - Guia de Integração SharePoint + Power Apps

> **Projeto**: ICMBio GovBR Component Library  
> **Assunto**: Integração de dados via SharePoint Lists  
> **Versão**: 2.0  
> **Data**: 07/02/2026

---

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura de Dados](#arquitetura-de-dados)
3. [Padrões de Integração](#padrões-de-integração)
4. [Conectores e Fluxos](#conectores-e-fluxos)
5. [Exemplos Práticos](#exemplos-práticos)
6. [Boas Práticas](#boas-práticas)
7. [Troubleshooting](#troubleshooting)

---

## Visão Geral

Este guia descreve como integrar **SharePoint Lists** com **Power Apps** e **Componentes PCF** para criar aplicações low code conectadas a uma fonte de dados centralizada e colaborativa.

### Por que SharePoint para dados?

| Aspecto | Benefício |
|--------|----------|
| **Colaboração** | Múltiplos usuários acessam/editam dados simultâneamente |
| **Histórico** | Versioning automático e Recycle Bin |
| **Permissões** | Controle granular (site, lista, item) |
| **Integração M365** | Teams, Excel, Power Automate, Power BI |
| **Sem custo extra** | Incluído na licença Microsoft 365 |
| **Sincronização** | Automática entre apps e OneDrive |

---

## Arquitetura de Dados

### Modelo Conceitual

```
SharePoint Site (govbr-components)
│
├── List: UnidadesConservacao
│   ├── Title (Text)
│   ├── NomeOficial (Text)
│   ├── Tipo (Choice: PN/RB/EE/APA/FN)
│   ├── Area (Number)
│   ├── Estado (Choice: UF's)
│   ├── Responsavel (Person)
│   ├── Status (Choice: Ativa/Manutencao/Desativada)
│   ├── DataCriacao (Date)
│   └── Observacoes (Multiline)
│
├── List: Biodiversidade
│   ├── Title (Text)
│   ├── NomeCientifico (Text)
│   ├── Categoria (Choice)
│   ├── UnidadeConservacao (Lookup → UnidadesConservacao)
│   ├── StatusConservacao (Choice)
│   ├── PopulacaoEstimada (Number)
│   ├── DataAtualizacao (Date)
│   └── Pesquisador (Person)
│
└── List: AtivosPorUnidade
    ├── Title (Text)
    ├── Unidade (Lookup → UnidadesConservacao)
    ├── TipoAtivo (Text)
    ├── Quantidade (Number)
    └── DataInventario (Date)
```

### Fluxo de Dados Bidirecional

```
SharePoint List ↔ Power Apps ↔ PCF Components ↔ User Interface
   (Storage)    (Binding)   (Rendering)      (Interaction)
```

---

## Padrões de Integração

### Padrão 1: Leitura Simples

**Caso de uso**: Exibir lista de unidades em galeria

```powershell
# Power Fx (Canvas App)

// Gallery de leitura
Items = 'UnidadesConservacao'

// Ao selecionar item
OnSelect = Set(varSelectedItem, ThisItem);
           Navigate(DetailScreen)

// Tela de detalhes
Title1.Text = varSelectedItem.Title
Value1.Text = varSelectedItem.Area & " hectares"
```

### Padrão 2: CRUD (Create, Read, Update, Delete)

```powershell
// CREATE - Novo registro
OnSelect = Patch(
    'UnidadesConservacao',
    Defaults('UnidadesConservacao'),
    {
        Title: InputNome.Value,
        NomeOficial: InputOficial.Value,
        Tipo: ComboTipo.Value,
        Area: Value(InputArea.Value),
        Estado: ComboEstado.Value,
        Status: "Ativa",
        DataCriacao: Today()
    }
);
Notify("Unidade criada!", NotificationType.Success)

// UPDATE - Modificar registro
OnSelect = Patch(
    'UnidadesConservacao',
    varSelectedItem,
    {
        NomeOficial: InputOficial.Value,
        Area: Value(InputArea.Value),
        Responsavel: ComboResponsavel.Value
    }
);
Notify("Unidade atualizada!", NotificationType.Success)

// DELETE - Remover registro
OnSelect = If(
    Confirm("Deseja remover esta unidade?"),
    Remove('UnidadesConservacao', varSelectedItem);
    Notify("Unidade removida!", NotificationType.Success);
    Back(),
    Notify("Operação cancelada", NotificationType.Information)
)

// READ - Já mostrado em "Leitura Simples"
```

### Padrão 3: Filtros Avançados

```powershell
// Múltiplos filtros
Items = Filter(
    'UnidadesConservacao',
    (IsBlank(ComboEstado.Value) OR Estado = ComboEstado.Value) AND
    (IsBlank(ComboTipo.Value) OR Tipo = ComboTipo.Value) AND
    (IsBlank(InputBusca.Value) OR 
     Search(InputBusca.Value, Title, NomeOficial))
)

// Ordenação adicional
Sort(
    Filter(...),
    Title,
    SortOrder.Ascending
)
```

### Padrão 4: Pesquisa e Autocomplete

```powershell
// Combo com busca dinâmica
SearchFields = ["Title", "NomeOficial"]
Items = Filter(
    'UnidadesConservacao',
    StartsWith(Title, ComboSearch.SearchText) OR
    StartsWith(NomeOficial, ComboSearch.SearchText)
)

// Lookup (referência a outra lista)
Items = 'UnidadesConservacao'
OnChange = Set(
    varSelectedUnidade,
    ComboUnidade.Selected
)
```

### Padrão 5: Agregações e Sumarizações

```powershell
// Contar registros
CountLabel.Text = CountRows('UnidadesConservacao') & " unidades"

// Somar área total
TotalArea.Text = Text(
    Sum('UnidadesConservacao', Area),
    "[$-pt-BR]#,##0 hectares"
)

// Contar por estado
StateCount = CountIf(
    'UnidadesConservacao',
    Estado = "SP"
)

// Média de áreas
AvgArea.Text = Text(
    Average('UnidadesConservacao', Area),
    "0.00"
)
```

### Padrão 6: Sincronização com Dataverse (Híbrido)

Para cenários onde você precisa de **Dataverse + SharePoint**:

```powershell
// Tabela Dataverse como "cache"
// Sincronizado via Power Automate Flow

Trigger: Item created/updated em UnidadesConservacao (SharePoint)
↓
Action 1: Verificar se existe em Dataverse (Query)
↓
Action 2: Se não existe → Criar (Create row)
↓
Action 3: Se existe → Atualizar (Update row)
↓
Result: Dataverse espelha SharePoint em tempo real
```

---

## Conectores e Fluxos

### 1. Connector: SharePoint

**Para Canvas Apps:**

```
Data → Add data source → SharePoint → Selecionar site → Selecionar lista
```

**No Power Fx:**

```powershell
'UnidadesConservacao'  // Referência direto à lista
```

### 2. Connector: Excel Online

Para sincronizar entre Excel e SharePoint:

```powershell
// Exportar dados do Power Apps para Excel
Export(
    'UnidadesConservacao',
    "Unidades.xlsx",
    ExportFormat.Excel
)

// Importar dados do Excel para SharePoint
ForAll(
    ExcelTable,
    Patch(
        'UnidadesConservacao',
        Defaults('UnidadesConservacao'),
        ThisRecord
    )
)
```

### 3. Flow: Sincronização SharePoint ↔ Teams

```
Trigger: Item modified em SharePoint
↓
Action 1: Compor mensagem adaptativa
↓
Action 2: Enviar para canal Teams
↓
Action 3: Registrar timestamp em coluna
↓
Result: Time notificado de mudanças em tempo real
```

**YAML da mensagem Teams:**

```json
{
  "type": "message",
  "from": {
    "id": "28:123456",
    "name": "ICMBio Bot"
  },
  "text": "Nova unidade criada",
  "attachments": [
    {
      "contentType": "application/vnd.microsoft.card.adaptive",
      "contentUrl": null,
      "content": {
        "type": "AdaptiveCard",
        "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
        "version": "1.4",
        "body": [
          {
            "type": "TextBlock",
            "text": "Título: {title}",
            "weight": "bolder"
          },
          {
            "type": "TextBlock",
            "text": "Tipo: {tipo}"
          }
        ]
      }
    }
  ]
}
```

### 4. Flow: Notificações por Email

```
Trigger: Item created em UnidadesConservacao
↓
Action 1: Listar usuários no grupo "Administradores"
↓
Action 2: Para cada usuário:
  - Enviar email com detalhes do item
  - Incluir link para abrir no Power Apps
↓
Result: Aprovadores notificados automaticamente
```

---

## Exemplos Práticos

### Exemplo 1: App CRUD Completo

**Estrutura da App:**

```
Screens:
  1. ListScreen (Galeria de unidades)
     - Gallery com filtros
     - Botão criar novo
     - GovBrButton para editar
  
  2. EditScreen (Formulário de edição/criação)
     - Inputs para cada coluna
     - Validações
     - Botões salvar/cancelar
  
  3. DetailScreen (Visualização de detalhes)
     - Informações somente leitura
     - Gráficos relacionados
```

**Código do EditScreen:**

```powershell
// Modo: novo ou edição
Set(varIsNewRecord, IsBlank(varSelectedItem))

// Inicializar valores
Title1.Text = If(varIsNewRecord, "", varSelectedItem.Title)
InputNome.Default = If(varIsNewRecord, "", varSelectedItem.Title)
ComboTipo.Default = If(varIsNewRecord, "", varSelectedItem.Tipo)

// Salvar
ButtonSalvar.OnSelect = If(
    IsBlank(InputNome.Value),
    Notify("Nome é obrigatório!", NotificationType.Error),
    If(
        varIsNewRecord,
        // Criar novo
        Patch(
            'UnidadesConservacao',
            Defaults('UnidadesConservacao'),
            {
                Title: InputNome.Value,
                Tipo: ComboTipo.Value,
                Estado: ComboEstado.Value,
                Area: Value(InputArea.Value),
                DataCriacao: Today(),
                Status: "Ativa"
            }
        ),
        // Atualizar existente
        Patch(
            'UnidadesConservacao',
            varSelectedItem,
            {
                Title: InputNome.Value,
                Tipo: ComboTipo.Value,
                Estado: ComboEstado.Value,
                Area: Value(InputArea.Value)
            }
        )
    );
    Notify("Salvo com sucesso!", NotificationType.Success);
    Back()
)
```

### Exemplo 2: Dashboard com Gráficos

```powershell
// Coleção com contagem por estado
ClearCollect(
    StateStats,
    GroupBy(
        'UnidadesConservacao',
        Estado,
        "UnidadesPorEstado"
    )
)

// Chart vinculada
Items = StateStats
XAxisLabel = "UnidadesPorEstado"
YAxisLabel = CountRows(UnidadesPorEstado)

// Exemplo com Power BI embedding
PowerBIEmbed.PBIWorkspaceId = "workspace-id"
PowerBIEmbed.PBIReportId = "report-id"
```

### Exemplo 3: Validação em Cascata

```powershell
// Combo Tipo
Items = Distinct('UnidadesConservacao', Tipo)

// Combo Estado (filtra conforme tipo selecionado)
Items = Distinct(
    Filter('UnidadesConservacao', Tipo = ComboTipo.Value),
    Estado
)

// Se nenhum match, desabilitar
DisplayMode = If(
    CountRows(ComboEstado.Items) > 0,
    DisplayMode.Edit,
    DisplayMode.Disabled
)
```

---

## Boas Práticas

### 1. Segurança

- ✅ Use **Person** campos para Responsible/Approvers (sincroniza com Azure AD)
- ✅ Configure **Item-level permissions** para dados sensíveis
- ✅ Não exiba dados de usuário não-autorizado
- ✅ Use **Power Automate** para operações batch (não exponha credenciais)

```powershell
// Validar permissão antes de exibir campo sensível
If(
    User().Email in ApproversList,
    ValueField.Visible = true,
    ValueField.Visible = false
)
```

### 2. Performance

- ✅ Use **Delegation** para filtros/busca (SharePoint suporta)
- ✅ Limite resultados com **FirstN()**
- ✅ Cache resultados em **Collections** para operações repetidas
- ✅ Minimize chamadas a **Refresh()**

```powershell
// Bom - delegado
Items = Filter('UnidadesConservacao', StartsWith(Title, InputBusca.Value))

// Ruim - não delegado
Items = Filter('UnidadesConservacao', Find(InputBusca.Value, Title) > 0)
```

### 3. Tratamento de Erros

```powershell
// Capturar erros de Save
OnFailure = Notify(
    "Erro ao salvar: " & Error(),
    NotificationType.Error
)

// Retry com exponential backoff
OnFailure = If(
    varRetryCount < 3,
    Set(varRetryCount, varRetryCount + 1);
    Retry(),
    Notify("Falha após 3 tentativas", NotificationType.Error)
)
```

### 4. Sincronização de Dados

- ✅ Use **Automatic refresh** quando dados são críticos
- ✅ Implementar **Last Modified tracking** para conflict resolution
- ✅ Use **Power Automate** para sincronizar com múltiplos destinos

```powershell
// Detectar mudança de outro usuário
OnTimer = If(
    varLastFetch < 'UnidadesConservacao'.Modified,
    Refresh('UnidadesConservacao');
    Notify("Dados atualizados!", NotificationType.Information)
)
```

### 5. Nomenclatura e Organização

| Elemento | Padrão | Exemplo |
|----------|--------|---------|
| **Collections** | `col<Name>` | `colUnidades`, `colFiltered` |
| **Variables** | `var<Name>` | `varSelectedItem`, `varIsLoading` |
| **Screens** | `<Purpose>Screen` | `ListScreen`, `EditScreen` |
| **Controls** | `<Type><Purpose>` | `GalleryUnidades`, `InputNome` |
| **Functions** | `fn<Action>` | `fnValidateEmail`, `fnCalculateTotal` |

---

## Troubleshooting

### Q: Power Apps não encontra a lista SharePoint
**R**: 
```powershell
# 1. Validar que você tem acesso ao site
Get-PnPList -Url https://icmbio.sharepoint.com/sites/govbr-components

# 2. Verificar se a lista não está em "Contenção" (Recycle Bin)
# 3. Re-conectar no Power Apps (sair e entrar novamente)
```

### Q: Dados não sincronizam quando múltiplos usuários editam
**R**:
```powershell
# Implementar refresh automático
Timer1.Duration = 30000  // 30 segundos
Timer1.OnTimerEnd = Refresh('UnidadesConservacao')
Timer1.Repeat = true
```

### Q: Patch retorna erro "Cannot write to read-only"
**R**:
```powershell
# Validar que o campo não é read-only
# Algumas colunas (Created, Modified) são automáticas
# Use apenas colunas editáveis no Patch

// Permitido
Patch(..., {Title: "novo"}, {Area: 100})

// Não permitido
Patch(..., {Created: Today()}, {Modified: Now()})
```

### Q: Choice dropdown exibe valores errados/duplicados
**R**:
```powershell
# Reciar a coluna e validar valores
Connect-PnPOnline -Url https://icmbio.sharepoint.com/sites/govbr-components
Remove-PnPField -List UnidadesConservacao -Identity Tipo -Force
Add-PnPField -List UnidadesConservacao -DisplayName "Tipo" -Type Choice \
    -Choices @("PN", "RB", "EE", "APA")
```

### Q: Flow de sincronização roda múltiplas vezes
**R**:
```powershell
# Adicionar verificação para evitar loops
if (trigger outputs)?['body/modified'] > 
    triggerBody()?['body/triggerModified'])
{
    // Processar apenas se foi alterado por outro usuário
    // Evita loop quando o próprio flow modifica a lista
}
```

---

## Próximas Etapas

1. **Model-Driven Apps**: Documentar padrões específicos para MDA
2. **Power Automate Avançado**: Workflows complexos de aprovação
3. **Power BI Integration**: Dashboards e relatórios conectados
4. **Mobile Optimization**: Aplicações responsivas para celular
5. **Performance Tuning**: Otimização para >50.000 registros

---

## Referências

- [Power Apps Documentation](https://learn.microsoft.com/pt-br/power-apps/)
- [Power Fx Language Reference](https://learn.microsoft.com/pt-br/power-platform/power-fx/overview)
- [SharePoint REST API](https://learn.microsoft.com/pt-br/sharepoint/dev/api/rest/sharepoint-rest-quickstart)
- [PnP PowerShell](https://pnp.github.io/powershell/)

---

**Documento criado em**: 07/02/2026  
**Mantido por**: Coordenação-Geral de Governança e Gestão Estratégica (CGGE/ICMBio)
