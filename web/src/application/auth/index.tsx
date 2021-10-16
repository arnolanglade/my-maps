import React, {useState} from 'react';
import {Profile} from "../../cartography/map/domain/cartographer";
import {getProfile} from "../../cartography/map/use-cases/cartographer";

export const AuthContext = React.createContext<{
    profile?: Profile,
    login: () => void
    logout: () => void
}>({
    profile: undefined,
    login: () => {},
    logout: () => {},
});

const AuthProvider: React.FC = ({children}) => {
    const [profile, setProfile] = useState<Profile>();

    const login = async () => {
        const profile = await getProfile();
        setProfile(profile);
    };
    const logout = () => setProfile(undefined);

    return (
        <AuthContext.Provider value={{profile, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
