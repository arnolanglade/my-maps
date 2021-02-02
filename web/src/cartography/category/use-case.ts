import HttpClient from "../../application/HttpClient";
import {CategoryClass, CategoryDatagridRow} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<CategoryClass[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): CategoryClass => new CategoryClass(category)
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
