import {Category} from "./domain";
import HttpClient from "../../../application/http/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<Category[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: { code: string, icon: string , iconColor: string }): Category => new Category(category)
    );
}