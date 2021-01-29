import HttpClient from "../../application/HttpClient";
import {AutocompleteModel, CategoryClass} from "./domain";
import {RowModel} from "@material-ui/data-grid";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<AutocompleteModel[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): AutocompleteModel => new CategoryClass(category).toAutocompleteModel()
    );
}

export const getAllCategoriesToDisplayDatagrid = async (): Promise<RowModel[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): RowModel => new CategoryClass(category).toDatagridRowModel()
    );
}

export const changeCategoryIcon = async (categoryCode: string, icon: string): Promise<void> => {
    await httpClient.post(`/categories/change-icon`, {
        categoryCode,
        icon
    });
}
