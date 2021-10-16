import HttpClient from "../../../application/http/HttpClient";
import {CategoryDatagridRow} from "./domain";
import {Category} from "../../map";

const httpClient: HttpClient = new HttpClient();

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
