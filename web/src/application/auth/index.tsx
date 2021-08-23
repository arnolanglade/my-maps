import React, {useEffect, useState} from 'react';
import {getProfile, Profile} from "../../cartography/cartographer";

export const AuthContext = React.createContext<Profile|null>(null);

const AuthProvider: React.FC = ({children}) => {
    const [profile, setProfile] = useState<Profile|null>(null);

    useEffect(() => {
        (async (): Promise<void> => {
            const profile = await getProfile();
            setProfile(profile);
        })();
    }, []);

    return (
        <AuthContext.Provider value={profile}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
