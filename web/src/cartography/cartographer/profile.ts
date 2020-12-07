import HttpClient from "../../application/HttpClient";

const httpClient: HttpClient = new HttpClient();

export type Profile = {
    username: string;
    email: string;
}

export const getProfile = async (): Promise<Profile> => {
    const response = await httpClient.get(`/cartographers`);

    return response.data;
}
