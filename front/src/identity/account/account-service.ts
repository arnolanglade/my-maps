type AccountService = {
    username: string;
    email: string;
    password: string;
}

export const isAuthenticationSessionAvailable = (): boolean => {
    return true;
}

export const login = (username: string, password: string) => {

}

export const createNewAccount = (username: string, password: string, email: string) => {

}

export const resetPassword = (password: string) => {

}

export const askForResetPassword = (token: string) => {

}

export const isRenewalPasswordRequestValid = (token: string): boolean => {
    return true;
}