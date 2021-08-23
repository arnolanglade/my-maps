import React, {useEffect, useState} from 'react';
import {getProfile, Profile} from "../../cartography/cartographer";

export const AuthContext = React.createContext<{
    profile?: Profile,
    logout: () => void
}>({
    profile: undefined,
    logout: () => {},
});

const AuthProvider: React.FC = ({children}) => {
    const [profile, setProfile] = useState<Profile>();

    useEffect(() => {
        (async (): Promise<void> => {
            const profile = await getProfile();
            setProfile(profile);
        })();
    }, []);

    const logout = () => setProfile(undefined);

    return (
        <AuthContext.Provider value={{profile, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
