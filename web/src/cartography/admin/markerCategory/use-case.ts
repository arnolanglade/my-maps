import HttpClient from "../../../application/http/HttpClient";
import {MarkerCategoryDataGridRow} from "./domain";
import {Category} from "../../map";

const httpClient: HttpClient = new HttpClient();

export const getAllCategoriesToDisplayDatagrid = async (): Promise<MarkerCategoryDataGridRow[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: {code: string, icon: string}): MarkerCategoryDataGridRow => {
            return {id: category.code, code: category.code, icon: category.icon}
        }
    );
}

export const changeCategoryIcon = async (categoryCode: string, icon: string): Promise<void> => {
    await httpClient.post(`/settings/categories/change-icon`, {
        categoryCode,
        icon
    });
}
