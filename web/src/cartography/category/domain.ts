import {RowModel} from "@material-ui/data-grid";

export type AutocompleteModel = {
    code: string,
    label: string,
    icon: string,
}

export class CategoryClass {
    private code: string;
    private icon: string;

    constructor(state: {code: string, icon: string}) {
        this.code = state.code;
        this.icon = state.icon;
    }

    public toDatagridRowModel(): RowModel {
        return {
            id: this.code,
            code: this.code,
            icon: this.icon,
        }
    }

    public toAutocompleteModel(): AutocompleteModel {
        return {
            code: this.code,
            label: this.code,
            icon: this.icon,
        }
    }
}