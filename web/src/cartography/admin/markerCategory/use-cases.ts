import HttpClient from "../../../application/http/HttpClient";
import {MarkerCategoryDataGridRow} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getAllCategoriesDataGridRows = async (): Promise<MarkerCategoryDataGridRow[]> => {
    const response = await httpClient.get(`/admin/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): MarkerCategoryDataGridRow => {
            return {id: category.code, code: category.code, icon: category.icon}
        }
    );
}

export const changeCategoryIcon = async (categoryCode: string, icon: string): Promise<void> => {
    await httpClient.post(`/admin/categories/change-icon`, {
        categoryCode,
        icon
    });
}
