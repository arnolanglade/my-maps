import React, {useState, useEffect} from 'react';
import {useHistory, useParams} from "react-router-dom";
import {getProfile, Profile} from '../../profile';
import {isAuthenticationSessionAvailable} from '../../../identity/account';
import {getMap, MapService} from '../map-service';
import MapAppBar from "./layout/MapAppBar";
import {ProfilePopover} from "../../profile";
import MapListDrawer from "./layout/MapListDrawer";
import CreateMapDialog from "./layout/CreateMapDialog";
import Mapbox from "./layout/Mapbox";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'

const MapEdition: React.FC = () => {
    const history = useHistory();
    const {mapId} = useParams<{mapId: string}>()
    const [isAuthenticationSession, toggleAuthenticationSession] = useState<boolean>();
    const [profile, setProfile] = useState<Profile>();
    const [map, setMap] = useState<MapService>();
    const [isDrawerOpen, toggleDrawerState] = useState<boolean>(false);
    const [isCreateMapDialogOpen, toggleCreateMapDialog] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement | null>(null);
    const isProfilePopoverOpen = Boolean(profilePopoverAnchor);

    useEffect(() => {
        const getAndSetAuthenticationSession = async (): Promise<void> => {
            const isAvailable = await isAuthenticationSessionAvailable();
            toggleAuthenticationSession(isAvailable);
        }

        getAndSetAuthenticationSession();
    }, []);

    if (false === isAuthenticationSession) {
        history.push('/login');
    }

    useEffect(() => {
        const getAndSetProfile = async (): Promise<void> => {
            const profile = await getProfile();
            setProfile(profile);
        }

        getAndSetProfile();
    }, []);

    useEffect(() => {
        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    return (
        <div>
            <MapAppBar
                title={map?.name}
                openDrawer={() => toggleDrawerState(true)}
                openProfile={(event) => setProfilePopoverAnchor(event.currentTarget)}
            />

            <ProfilePopover
                profile={profile}
                isProfilePopoverOpen={isProfilePopoverOpen}
                closeProfilePopover={() => setProfilePopoverAnchor(null)}
                profilePopoverAnchor={profilePopoverAnchor}
            />

            <MapListDrawer
                isDrawerOpen={isDrawerOpen}
                refreshMapList={refreshMapList}
                closeDrawer={() => toggleDrawerState(false)}
                openCreateMapDialog={() => toggleCreateMapDialog(true)}
            />

            <CreateMapDialog
                isCreateMapDialogOpen={isCreateMapDialogOpen}
                closeDialog={() => toggleCreateMapDialog(false)}
                refreshMapList={() => toggleRefreshMapList(!refreshMapList)}
            />

            <Mapbox markers={map?.markers}/>
        </div>
    );
}

export default MapEdition;

