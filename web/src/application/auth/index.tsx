import React, {useState} from 'react';
import {Profile} from "../../cartography/map-creation/cartographer/domain";
import {getProfile} from "../../cartography/map-creation/cartographer/use-cases";

export const AuthContext = React.createContext<{
    profile?: Profile,
    login: () => void
    logout: () => void
    isPremiumCartographer: () => boolean
}>({
    profile: undefined,
    login: () => {},
    logout: () => {},
    isPremiumCartographer: () => false,
});

const AuthProvider: React.FC = ({children}) => {
    const [profile, setProfile] = useState<Profile>();

    const login = async () => {
        const profile = await getProfile();
        setProfile(profile);
    };

    const logout = () => setProfile(undefined);

    const isPremiumCartographer = () => profile?.isPremium||false;

    return (
        <AuthContext.Provider value={{profile, login, logout, isPremiumCartographer}}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
