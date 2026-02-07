# 03 - Catálogo de Componentes GOV.BR

> **Projeto**: ICMBio GovBR Component Library  
> **Versão**: 2.0  
> **Última Atualização**: 07/02/2026

---

## 📦 Componentes Disponíveis

### 1. GovBrButton ✅
**Status**: Implementado  
**Namespace**: ICMBio.GovBrButton  
**Versão**: 1.0.0

#### Descrição
Botão padrão seguindo o Design System do Governo Federal.

#### Propriedades

| Propriedade | Tipo | Obrigatório | Padrão | Descrição |
|-------------|------|-------------|--------|-----------|
| buttonText | SingleLine.Text | Sim | "Clique aqui" | Texto exibido no botão |
| buttonType | Enum | Não | primary | Estilo visual (primary, secondary, tertiary) |
| onClick | SingleLine.Text | Não | - | Timestamp do último clique (output) |

#### Exemplo de Uso

Campo: Ação do Formulário Controle: GovBrButton buttonText: "Salvar Unidade de Conservação" buttonType: primary

#### Screenshots
[Adicionar screenshots]

---

### 2. GovBrInput 🚧
**Status**: Planejado  
**Prioridade**: Alta

#### Descrição
Campo de entrada de texto padrão GOV.BR.

#### Propriedades Planejadas
- label (texto do rótulo)
- placeholder (texto de ajuda)
- required (obrigatório)
- validationMessage (mensagem de validação)
- inputType (text, email, tel, url)

---

### 3. GovBrSelect 🚧
**Status**: Planejado  
**Prioridade**: Alta

---

### 4. GovBrCard 🚧
**Status**: Planejado  
**Prioridade**: Média

---

### 5. GovBrTable 🚧
**Status**: Planejado  
**Prioridade**: Alta

---

### 6. GovBrMessage 🚧
**Status**: Planejado  
**Prioridade**: Alta

#### Descrição
Componente de mensagens de feedback (sucesso, erro, aviso, informação).

---

### 7. GovBrHeader 🚧
**Status**: Planejado  
**Prioridade**: Média

#### Descrição
Cabeçalho padrão GOV.BR com logo do ICMBio.

---

### 8. GovBrFooter 🚧
**Status**: Planejado  
**Prioridade**: Baixa

---

## 📋 Roadmap de Desenvolvimento

### Sprint 1 (Concluída)
- [x] GovBrButton

### Sprint 2 (Próxima)
- [ ] GovBrInput
- [ ] GovBrSelect
- [ ] GovBrMessage

### Sprint 3 (Futura)
- [ ] GovBrCard
- [ ] GovBrTable

### Sprint 4 (Futura)
- [ ] GovBrHeader
- [ ] GovBrFooter
- [ ] Componentes customizados para Projeto 2 e 3

---

## 🎨 Padrões de Design

Todos os componentes seguem:
- **Design System GOV.BR** (versão 3.7.0)
- **Cores**: Paleta oficial do Governo Federal
- **Tipografia**: Rawline e Raleway
- **Acessibilidade**: WCAG 2.1 Nível AA
- **Responsividade**: Mobile-first

---

## 📞 Suporte

Para dúvidas ou sugestões:
- **Responsável**: CGGE/ICMBio
- **Email**: [email institucional]
- **Documentação**: C:\Projetos\ICMBio\01-GovBR-ComponentLibrary\docs