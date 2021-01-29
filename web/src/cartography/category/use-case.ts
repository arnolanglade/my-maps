import HttpClient from "../../application/HttpClient";
import {CategoryAutocompleteOption, CategoryClass, CategoryDatagridRow} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<CategoryAutocompleteOption[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): CategoryAutocompleteOption => new CategoryClass(category).toAutocompleteOption()
    );
}

export const getAllCategoriesToDisplayDatagrid = async (): Promise<CategoryDatagridRow[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): CategoryDatagridRow => new CategoryClass(category).toDatagridRow()
    );
}

export const changeCategoryIcon = async (categoryCode: string, icon: string): Promise<void> => {
    await httpClient.post(`/categories/change-icon`, {
        categoryCode,
        icon
    });
}
