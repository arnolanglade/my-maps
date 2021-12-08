export class Category {
    public readonly code: string;
    public readonly label: string;
    public readonly icon: string;
    public readonly iconColor: string;

    constructor(state: { code: string, icon: string, iconColor: string }) {
        this.code = state.code;
        this.label = state.code;
        this.icon = state.icon;
        this.iconColor = state.iconColor;
    }
}
