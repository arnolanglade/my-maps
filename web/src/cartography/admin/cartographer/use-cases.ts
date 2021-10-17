import HttpClient from "../../../application/http/HttpClient";
import {CartographerDataGridRow} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getAllCartographerDataGridRows = async (): Promise<CartographerDataGridRow[]> => {
    const response = await httpClient.get(`/settings/cartographers`);

    return response.data;
}

