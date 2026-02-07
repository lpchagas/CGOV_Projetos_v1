# ICMBio Power Platform + GOV.BR DS - AI Agent Instructions

## Project Overview

This workspace contains **ICMBio's Power Platform solutions** integrated with the Brazilian Government's Design System (GOV.BR DS). The project structure consists of three main initiatives housed in separate folders (`01-GovBR-ComponentLibrary`, `02-PlanejamentoEstrategico`, `03-GestaoRiscos`), with Project 1 being the active component library development.

**Key Architecture:**
- **Power Apps Component Framework (PCF)** controls built with TypeScript that wrap GOV.BR DS components
- **GOV.BR Design System** (@govbr-ds/core v3.7.0) for federal government UI standards
- **Power Platform solutions** packaged as `.cdsproj` files for deployment to Dataverse environments

## Critical Developer Workflows

### Building PCF Components
Always work from `01-GovBR-ComponentLibrary/pcf-components/` directory:
```powershell
npm run build          # Compile TypeScript to PCF bundle
npm start watch        # Launch test harness with hot reload
```

The test harness (`npm start watch`) is the primary development tool - it auto-refreshes on code changes and provides an interactive property editor.

### Component Structure Pattern
Every PCF component follows this exact structure (see `GovBrButton/` as reference):
```
ComponentName/
├── ControlManifest.Input.xml    # Defines properties, namespace, display names
├── index.ts                     # Component lifecycle (init/updateView/getOutputs/destroy)
├── generated/ManifestTypes.d.ts # Auto-generated from manifest (never edit)
└── package.json                 # Local dependencies (govbr-ds/core)
```

### GOV.BR DS Integration
CSS must be loaded via CDN in the `init()` method:
```typescript
const cssLink = document.createElement("link");
cssLink.rel = "stylesheet";
cssLink.href = "https://cdn.jsdelivr.net/npm/@govbr-ds/core/dist/core.min.css";
document.head.appendChild(cssLink);
```

Apply GOV.BR classes directly to HTML elements: `br-button`, `br-card`, `br-input`, etc. See [govbr-ds-core/index.html](../01-GovBR-ComponentLibrary/govbr-ds-core/index.html) for working component examples (demonstra componentes do GOV.BR DS).

### Solution Packaging
Solutions are .NET MSBuild projects (`ICMBioGovBRComponentLibrary.cdsproj`) that reference compiled PCF bundles. Build commands are Power Platform CLI-specific:
```powershell
pac solution init --publisher-name ICMBio --publisher-prefix icm
pac solution add-reference --path ../pcf-components
msbuild /t:build /restore  # Requires .NET SDK 8.0.417+
```

## Project-Specific Conventions

### Namespace & Naming
- **Namespace:** All components use `ICMBio` (defined in ControlManifest.Input.xml)
- **Component names:** PascalCase with `GovBr` prefix (e.g., `GovBrButton`, `GovBrInput`)
- **Output properties:** Always named `onClick`, `onValueChange`, etc. - returned via `getOutputs()`

### Property Types
Manifest properties follow PCF type system:
- `SingleLine.Text` for strings
- `Enum` for fixed choices (primary/secondary/tertiary button types)
- `usage="bound"` for input properties, `usage="output"` for event callbacks

### TypeScript Patterns
Components implement `ComponentFramework.StandardControl<IInputs, IOutputs>`:
- Store `notifyOutputChanged` callback in `init()` to trigger output updates
- Always call `notifyOutputChanged()` after setting output values
- Clean up event listeners in `destroy()`
- Use `context.parameters.propertyName.raw` to access values

## Documentation & References

**Comprehensive Guides:**
- [docs/02-SETUP-GUIDE.md](../docs/02-SETUP-GUIDE.md) - Full environment setup (798 lines, beginner-focused)
- [docs/03-COMPONENT-CATALOG.md](../docs/03-COMPONENT-CATALOG.md) - Component roadmap and specifications
- [docs/07-PROJECT-INFO.md](../docs/07-PROJECT-INFO.md) - Project scope, legal basis, deliverables
- [docs/04-SHAREPOINT-INTEGRATION.md](../docs/04-SHAREPOINT-INTEGRATION.md) - SharePoint Lists integration patterns
- [docs/05-DEPLOYMENT-GUIDE.md](../docs/05-DEPLOYMENT-GUIDE.md) - Complete deployment guide
- [docs/06-TROUBLESHOOTING.md](../docs/06-TROUBLESHOOTING.md) - Common problems and solutions

**External Resources:**
- GOV.BR DS: https://www.gov.br/ds/
- PCF Framework: https://learn.microsoft.com/power-apps/developer/component-framework/overview
- Power Platform CLI: https://learn.microsoft.com/power-platform/developer/cli/introduction

## Active Development Status

**Completed:** GovBrButton component (fully implemented in [GovBrButton/](../01-GovBR-ComponentLibrary/pcf-components/GovBrButton/))  
**Next Sprint:** GovBrInput, GovBrSelect, GovBrMessage (see docs/03-COMPONENT-CATALOG.md for priorities)  
**Future Projects:** 02-PlanejamentoEstrategico and 03-GestaoRiscos folders are placeholders (empty)

## AI Agent Best Practices

- When creating new components, copy the structure from `GovBrButton/` exactly
- Always test in the harness before building solutions
- Verify manifest changes regenerate `ManifestTypes.d.ts` by running `npm run build`
- GOV.BR DS components must visually match https://www.gov.br/ds/ specifications
- Solutions must target .NET Framework 4.6.2 (Power Platform requirement)
