import HttpClient from "../../application/HttpClient";
import {Cartographer, Profile} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getProfile = async (): Promise<Profile> => {
    const response = await httpClient.get(`/cartographers`);

    return response.data;
}

export const searchCartographers = async (): Promise<Cartographer[]> => {
    return new Promise<Cartographer[]>(function (resolve, reject) {
        setTimeout(() => resolve([
            {
                username: 'arn0',
                email: 'arn0@mail.com',
            },
            {
                username: 'billy',
                email: 'billy@mail.com',
            },
        ]), 1000);
    });
}
