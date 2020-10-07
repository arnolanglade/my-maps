export type Profile = {
    username: string;
    email: string;
}

export const getProfile = (): Profile => {
    return {
        username: 'arn0',
        email: 'arnaud.langlade@gmail.com',
    }
}
