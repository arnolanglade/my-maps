import {Category, CategoryState} from "../domain/marker-category";
import HttpClient from "../../../../application/http/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const askForAllCategories = async (): Promise<Category[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data.map(
        (category: CategoryState): Category => new Category(category)
    );
}