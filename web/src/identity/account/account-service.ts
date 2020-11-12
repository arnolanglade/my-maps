import HttpClient from "../../application/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const isAuthenticationSessionAvailable = (): boolean => {
    return true;
}

export const logout = async (): Promise<void> => {
    await httpClient.post(`/logout`);
}

export const login = async (username: string, password: string): Promise<void> => {
    await httpClient.post(`/login`, {
        username,
        password,
    });
}

export const createNewAccount = async (username: string, password: string, secondPassword: string, email: string): Promise<void> => {
    await httpClient.post(`/accounts`, {
        username,
        password,
        secondPassword,
        email,
    });
}

export const resetPassword = (password: string) => {

}

export const askForResetPassword = (token: string) => {

}

export const isRenewalPasswordRequestValid = (token: string): boolean => {
    return true;
}