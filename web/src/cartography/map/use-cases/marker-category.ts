import {Category} from "../domain/marker-category";
import HttpClient from "../../../application/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<Category[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: { code: string, icon: string }): Category => new Category(category)
    );
}