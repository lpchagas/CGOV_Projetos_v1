import { IInputs, IOutputs } from "./generated/ManifestTypes";

/**
 * Componente GOV.BR Input
 * 
 * Campo de entrada com suporte para múltiplos tipos de dados,
 * validação nativa, estados (focus, disabled, error) e
 * conformidade total com DS-Gov v3.7.0
 * 
 * Tipos suportados: text, email, tel, url, password
 * Acessibilidade: WCAG 2.1 AA
 * 
 * @author ICMBio CGGE
 * @version 1.0.0
 * @date 07/02/2026
 */
export class GovBrInput implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    
    // ==================== PROPRIEDADES PRIVADAS ====================
    
    private _container: HTMLDivElement;
    private _input: HTMLInputElement;
    private _label: HTMLLabelElement;
    private _helperText: HTMLDivElement;
    private _errorMessage: HTMLDivElement;
    private _wrapper: HTMLDivElement;
    
    private _notifyOutputChanged: () => void;
    private _cssLoaded = false;
    private _currentValue = "";
    private _lastValue = "";


    // ==================== INICIALIZAÇÃO ====================
    
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._container = container;
        this._notifyOutputChanged = notifyOutputChanged;

        // Carregar CSS do DS-Gov
        if (!this._cssLoaded) {
            this.loadGovBrCSS();
            this._cssLoaded = true;
        }

        // Criar estrutura HTML
        this.createUI(context);

        // Aplicar estilos iniciais
        this.applyGovBrStyles(context);

        // Adicionar listeners de eventos
        this.addEventListeners();

        // Adicionar suporte para navegação por teclado
        this.addKeyboardNavigation();

        // Adicionar listener para focus-visible (acessibilidade)
        this.addFocusVisibleListener();
    }


    // ==================== CICLO DE VIDA ====================

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        const newValue = context.parameters.inputValue?.raw || "";
        
        if (newValue !== this._lastValue && this._input) {
            this._input.value = newValue;
            this._lastValue = newValue;
            this._currentValue = newValue;
        }

        // Atualizar propriedades dinâmicas
        this.updateInputProperties(context);
    }

    public getOutputs(): IOutputs {
        return {
            inputValue: this._currentValue,
            onChange: this._currentValue,
            onBlur: this._currentValue
        };
    }

    public destroy(): void {
        // Limpeza de recursos
        if (this._input) {
            this._input.removeEventListener('change', this.onChange.bind(this));
            this._input.removeEventListener('blur', this.onBlur.bind(this));
            this._input.removeEventListener('keydown', this.onKeyDown.bind(this));
            this._input.removeEventListener('focus', this.onFocus.bind(this));
        }
    }


    // ==================== CRIAÇÃO DA INTERFACE ====================

    private createUI(context: ComponentFramework.Context<IInputs>): void {
        this._container.innerHTML = "";

        // Wrapper com estilos padrão
        this._wrapper = document.createElement("div");
        this._wrapper.style.fontFamily = "Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif";
        this._wrapper.style.marginBottom = "1.5rem";
        this._wrapper.style.display = "block";

        // Rótulo
        const label = context.parameters.label?.raw || "Campo de Entrada";
        const isRequired = context.parameters.isRequired?.raw === "true";
        
        this._label = document.createElement("label");
        this._label.textContent = label + (isRequired ? " *" : "");
        this._label.style.cssText = `
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
            font-size: 1rem;
            color: #000;
            font-family: Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif;
        `;

        // Campo de entrada
        this._input = document.createElement("input");
        const inputType = context.parameters.inputType?.raw || "text";
        this._input.type = inputType;
        this._input.placeholder = context.parameters.placeholder?.raw || "";
        this._input.className = "br-input";
        this._input.value = context.parameters.inputValue?.raw || "";
        this._input.style.cssText = `
            width: 100%;
            padding: 0.75rem 1rem;
            font-size: 1rem;
            border: 1px solid #8b8c8d;
            border-radius: 4px;
            font-family: Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            transition: border-color 0.2s ease, box-shadow 0.2s ease;
            box-sizing: border-box;
        `;

        // Aplicar desabilitado
        if (context.parameters.isDisabled?.raw === "true") {
            this._input.disabled = true;
            this._input.style.backgroundColor = "#f5f5f5";
            this._input.style.color = "#8b8c8d";
        }

        // Aplicar somente leitura
        if (context.parameters.isReadOnly?.raw === "true") {
            this._input.readOnly = true;
        }

        // Texto de ajuda
        if (context.parameters.helperText?.raw) {
            this._helperText = document.createElement("div");
            this._helperText.textContent = context.parameters.helperText.raw;
            this._helperText.style.cssText = `
                margin-top: 0.5rem;
                font-size: 0.875rem;
                color: #6c757d;
                font-family: Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            `;
        }

        // Mensagem de erro
        this._errorMessage = document.createElement("div");
        this._errorMessage.style.cssText = `
            margin-top: 0.5rem;
            font-size: 0.875rem;
            color: #e52207;
            font-family: Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif;
            display: none;
        `;
        if (context.parameters.errorMessage?.raw) {
            this._errorMessage.textContent = context.parameters.errorMessage.raw;
            this._errorMessage.style.display = "block";
        }

        // Montar estrutura
        this._wrapper.appendChild(this._label);
        this._wrapper.appendChild(this._input);
        if (this._helperText) {
            this._wrapper.appendChild(this._helperText);
        }
        this._wrapper.appendChild(this._errorMessage);

        this._container.appendChild(this._wrapper);

        // Armazenar valor inicial
        this._currentValue = this._input.value;
        this._lastValue = this._input.value;
    }


    // ==================== ESTILOS DS-GOV ====================

    private applyGovBrStyles(context: ComponentFramework.Context<IInputs>): void {
        const inputType = context.parameters.inputType?.raw || "text";
        const hasError = (context.parameters.errorMessage?.raw?.length ?? 0) > 0;

        if (hasError) {
            this._input.style.borderColor = "#e52207";
            this._input.style.boxShadow = "0 0 0 2px rgba(229, 34, 7, 0.1)";
        }

        // Cores do DS-Gov
        const primaryColor = "#1351b4";
        const errorColor = "#e52207";
        const disabledColor = "#f5f5f5";

        // Hover effect
        this._input.addEventListener("mouseenter", () => {
            if (!this._input.disabled && !this._input.readOnly && !hasError) {
                this._input.style.borderColor = primaryColor;
            }
        });

        this._input.addEventListener("mouseleave", () => {
            if (!this._input.disabled && !this._input.readOnly && !hasError) {
                this._input.style.borderColor = "#8b8c8d";
            }
        });

        // Focus effect
        this._input.addEventListener("focus", () => {
            if (!hasError) {
                this._input.style.borderColor = primaryColor;
                this._input.style.boxShadow = `0 0 0 2px rgba(19, 81, 180, 0.1)`;
                this._input.style.outline = "2px solid " + primaryColor;
                this._input.style.outlineOffset = "2px";
            } else {
                this._input.style.borderColor = errorColor;
            }
        });

        this._input.addEventListener("blur", () => {
            this._input.style.outline = "none";
            if (!hasError) {
                this._input.style.boxShadow = "none";
                this._input.style.borderColor = "#8b8c8d";
            }
        });
    }


    // ==================== EVENT HANDLERS ====================

    private onChange(event: Event): void {
        const target = event.target as HTMLInputElement;
        this._currentValue = target.value;
        this.validate();
        this._notifyOutputChanged();
    }

    private onBlur(event: Event): void {
        const target = event.target as HTMLInputElement;
        this._currentValue = target.value;
        this.validate();
        this._notifyOutputChanged();
    }

    private onFocus(event: Event): void {
        // Feedback visual já aplicado em applyGovBrStyles
    }

    private onKeyDown(event: KeyboardEvent): void {
        // Suporte para validação em tempo real para email, tel, url
        const inputType = this._input.type;

        if (inputType === "email" && event.key === "Enter") {
            this.validateEmail();
        } else if (inputType === "tel") {
            // Apenas permitir dígitos e alguns caracteres especiais
            const allowedKeys = /[0-9+\-()]/;
            if (!/[0-9+\-()[\]]/i.test(event.key) && event.key.length === 1) {
                event.preventDefault();
            }
        } else if (inputType === "url" && event.key === "Enter") {
            this.validateUrl();
        }
    }


    // ==================== VALIDAÇÃO ====================

    private validate(): void {
        const inputType = this._input.type;
        let isValid = true;
        let errorMsg = "";

        switch (inputType) {
            case "email":
                isValid = this.validateEmail();
                errorMsg = isValid ? "" : "Email inválido";
                break;
            case "tel":
                isValid = this.validateTel();
                errorMsg = isValid ? "" : "Telefone inválido";
                break;
            case "url":
                isValid = this.validateUrl();
                errorMsg = isValid ? "" : "URL inválida";
                break;
            default:
                isValid = true;
        }

        if (!isValid && this._errorMessage) {
            this._errorMessage.textContent = errorMsg;
            this._errorMessage.style.display = "block";
            this._input.style.borderColor = "#e52207";
            this._input.style.boxShadow = "0 0 0 2px rgba(229, 34, 7, 0.1)";
        } else if (this._errorMessage) {
            this._errorMessage.style.display = "none";
            this._input.style.borderColor = "#8b8c8d";
            this._input.style.boxShadow = "none";
        }
    }

    private validateEmail(): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return this._currentValue === "" || emailRegex.test(this._currentValue);
    }

    private validateTel(): boolean {
        const telRegex = /^[\d+\-()]{10,}$/;
        return this._currentValue === "" || telRegex.test(this._currentValue.replace(/\s/g, ""));
    }

    private validateUrl(): boolean {
        try {
            new URL(this._currentValue);
            return true;
        } catch {
            return this._currentValue === "";
        }
    }


    // ==================== ACESSIBILIDADE ====================

    private addKeyboardNavigation(): void {
        this._input.addEventListener("keydown", (event: KeyboardEvent) => {
            if (event.key === "Enter") {
                this.onBlur(event as unknown as Event);
            }
        });
    }

    private addFocusVisibleListener(): void {
        this._input.addEventListener("focus", () => {
            this._input.style.outline = "2px solid #1351b4";
            this._input.style.outlineOffset = "2px";
        });

        this._input.addEventListener("blur", () => {
            this._input.style.outline = "none";
        });
    }

    private addEventListeners(): void {
        this._input.addEventListener("change", this.onChange.bind(this));
        this._input.addEventListener("blur", this.onBlur.bind(this));
        this._input.addEventListener("keydown", this.onKeyDown.bind(this));
        this._input.addEventListener("focus", this.onFocus.bind(this));
    }


    // ==================== PROPRIEDADES DINÂMICAS ====================

    private updateInputProperties(context: ComponentFramework.Context<IInputs>): void {
        // Atualizar label
        if (context.parameters.label?.raw && this._label) {
            const isRequired = context.parameters.isRequired?.raw === "true";
            this._label.textContent = context.parameters.label.raw + (isRequired ? " *" : "");
        }

        // Atualizar placeholder
        if (context.parameters.placeholder?.raw && this._input) {
            this._input.placeholder = context.parameters.placeholder.raw;
        }

        // Atualizar estado desabilitado
        const isDisabled = context.parameters.isDisabled?.raw === "true";
        if (this._input) {
            this._input.disabled = isDisabled;
            this._input.style.backgroundColor = isDisabled ? "#f5f5f5" : "#fff";
            this._input.style.color = isDisabled ? "#8b8c8d" : "#000";
        }

        // Atualizar mensagem de erro
        const errorMsg = context.parameters.errorMessage?.raw;
        if (this._errorMessage) {
            if (errorMsg && errorMsg.length > 0) {
                this._errorMessage.textContent = errorMsg;
                this._errorMessage.style.display = "block";
            } else {
                this._errorMessage.style.display = "none";
            }
        }
    }


    // ==================== CSS DO DS-GOV ====================

    private loadGovBrCSS(): void {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "https://cdn.jsdelivr.net/npm/@govbr-ds/core/dist/styles/govbr-dsgov.min.css";
        document.head.appendChild(link);
    }
}
