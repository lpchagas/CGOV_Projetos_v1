import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class GovBrButton implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container: HTMLDivElement;
    private _button: HTMLButtonElement;
    private _notifyOutputChanged: () => void;
    private _clickValue: string;
    private _cssLoaded = false;

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this._container = container;
        this._notifyOutputChanged = notifyOutputChanged;
        this._clickValue = "";

        if (!this._cssLoaded) {
            this.loadGovBrCSS();
            this._cssLoaded = true;
        }

        const wrapper = document.createElement("div");
        wrapper.style.fontFamily = "Rawline, 'Helvetica Neue', Helvetica, Arial, sans-serif";
        wrapper.style.display = "inline-block";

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
        
        this._button.onmouseenter = () => {
            const type = context.parameters.buttonType?.raw || "primary";
            // DS-Gov usa gradient overlay em vez de trocar cor
            if (type === "primary") {
                this._button.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.08))";
            } else {
                this._button.style.backgroundImage = "linear-gradient(rgba(19, 81, 180, 0.08), rgba(19, 81, 180, 0.08))";
            }
            this._button.style.transform = "translateY(-2px)";
            this._button.style.boxShadow = "0 4px 8px rgba(0,0,0,0.2)";
        };
        
        this._button.onmouseleave = () => {
            const type = context.parameters.buttonType?.raw || "primary";
            this._button.style.backgroundImage = "none";
            this.applyButtonStyle(type);
            this._button.style.transform = "translateY(0)";
            this._button.style.boxShadow = "none";
        };

        // Estado Active/Pressed (DS-Gov spec)
        this._button.onmousedown = () => {
            const type = context.parameters.buttonType?.raw || "primary";
            if (type === "primary") {
                this._button.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.16))";
            } else {
                this._button.style.backgroundImage = "linear-gradient(rgba(19, 81, 180, 0.16), rgba(19, 81, 180, 0.16))";
            }
        };

        this._button.onmouseup = () => {
            const type = context.parameters.buttonType?.raw || "primary";
            if (type === "primary") {
                this._button.style.backgroundImage = "linear-gradient(rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.08))";
            } else {
                this._button.style.backgroundImage = "linear-gradient(rgba(19, 81, 180, 0.08), rgba(19, 81, 180, 0.08))";
            }
        };

        // Focus-visible para acessibilidade (WCAG 2.1 AA)
        this._button.addEventListener('focus', () => {
            this._button.style.outline = "2px solid #1351b4";
            this._button.style.outlineOffset = "2px";
        });

        this._button.addEventListener('blur', () => {
            this._button.style.outline = "none";
        });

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
                this._button.style.border = "1px solid #1351b4"; // Corrigido: DS-Gov usa 1px
                break;
            case "tertiary":
                this._button.style.backgroundColor = "transparent";
                this._button.style.color = "#1351b4";
                this._button.style.border = "none";
                this._button.style.textDecoration = "underline";
                break;
            default:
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