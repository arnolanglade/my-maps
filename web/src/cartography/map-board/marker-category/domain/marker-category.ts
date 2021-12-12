export type CategoryState = {
    code: string,
    icon: string,
    iconColor: string,
    labelEn: string,
    labelFr: string
}

export class Category {
    public readonly code: string;
    public readonly label: {[locale: string]: string};
    public readonly icon: string;
    public readonly iconColor: string;

    constructor(state: CategoryState) {
        this.code = state.code;
        this.label = {
            en: state.labelEn,
            fr: state.labelFr,
        };
        this.icon = state.icon;
        this.iconColor = state.iconColor;
    }
}
