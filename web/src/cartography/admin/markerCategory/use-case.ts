import HttpClient from "../../../application/HttpClient";
import {Category, CategoryDatagridRow} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<Category[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): Category => new Category(category)
    );
}

export const getAllCategoriesToDisplayDatagrid = async (): Promise<CategoryDatagridRow[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): CategoryDatagridRow => new Category(category).toDatagridRow()
    );
}

export const changeCategoryIcon = async (categoryCode: string, icon: string): Promise<void> => {
    await httpClient.post(`/settings/categories/change-icon`, {
        categoryCode,
        icon
    });
}
