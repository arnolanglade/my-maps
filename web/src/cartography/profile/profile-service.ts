export type ProfileService = {
    username: string;
    email: string;
}

export const getProfile = (): ProfileService => {
    return {
        username: 'arn0',
        email: 'arnaud.langlade@gmail.com',
    }
}
