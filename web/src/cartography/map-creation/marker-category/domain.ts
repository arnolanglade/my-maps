export class Category {
    public readonly code: string;
    public readonly label: string;
    public readonly icon: string;

    constructor(state: { code: string, icon: string }) {
        this.code = state.code;
        this.label = state.code;
        this.icon = state.icon;
    }
}
