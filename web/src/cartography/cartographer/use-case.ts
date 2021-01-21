import HttpClient from "../../application/HttpClient";
import {Profile} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getProfile = async (): Promise<Profile> => {
    const response = await httpClient.get(`/cartographers`);

    return response.data;
}
