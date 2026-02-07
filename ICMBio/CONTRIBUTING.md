# Contribuindo com o ICMBio GovBR Component Library

Obrigado por contribuir! Este guia descreve o fluxo recomendado para manter qualidade e conformidade com DS-Gov.

## Requisitos

- Node.js LTS
- .NET SDK 8.x
- Git

## Fluxo de contribuicao

1. Crie uma branch a partir de `main`:
   `git checkout -b feature/minha-mudanca`
2. Implemente a mudanca seguindo o padrao DS-Gov.
3. Rode os testes e builds locais:
   - `npm install` (em `01-GovBR-ComponentLibrary/pcf-components`)
   - `npm run build`
   - `dotnet build --configuration Release` (em `01-GovBR-ComponentLibrary/solutions/ICMBioGovBRComponentLibrary`)
4. Atualize documentacao relevante em `docs/`.
5. Abra um Pull Request com descricao clara e checklist de testes executados.

## Padroes de qualidade

- Conformidade DS-Gov: 95%+ por componente.
- Acessibilidade: WCAG 2.1 AA.
- Testes automatizados: 100% PASS.
- Bundle size: < 15KB por componente (meta).

## Padroes de commit

- Mensagens curtas e diretas.
- Exemplo: `feat: adicionar GovBrSelect com validacao`

## Estrutura de pastas

- `01-GovBR-ComponentLibrary/pcf-components/`: codigo dos componentes
- `01-GovBR-ComponentLibrary/solutions/`: solucao Power Platform
- `docs/`: documentacao

## Precisa de ajuda?

- Consulte [docs/INDEX.md](docs/INDEX.md)
- Abra uma issue com detalhes do problema
