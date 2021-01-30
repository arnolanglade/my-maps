import {RowModel} from "@material-ui/data-grid";

export type CategoryDatagridRow = RowModel;
export type CategoryAutocompleteOption = {
    code: string,
    label: string,
    icon: string,
}

export class CategoryClass {
    public readonly code: string;
    public readonly icon: string;

    constructor(state: {code: string, icon: string}) {
        this.code = state.code;
        this.icon = state.icon;
    }

    public toDatagridRow(): CategoryDatagridRow {
        return {
            id: this.code,
            code: this.code,
            icon: this.icon,
        }
    }

    public toAutocompleteOption(): CategoryAutocompleteOption {
        return {
            code: this.code,
            label: this.code,
            icon: this.icon,
        }
    }
}
