import React, {useState, useRef, useCallback, useEffect, MouseEvent, ChangeEvent} from 'react';
import {useIntl} from 'react-intl';
import {getProfile, ProfileService} from '../../profile';
import {isAuthenticationSessionAvailable} from '../../../identity/account/account-service';
import {getMap, MapService, Marker} from '../map-service';
import ReactMapGL, {NavigationControl, ScaleControl, GeolocateControl, Marker as MapMarker} from 'react-map-gl';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import AddIcon from '@material-ui/icons/Add';
import Geocoder from 'react-map-gl-geocoder'
import {
    IconButton,
    Typography,
    Divider,
    Drawer,
    Avatar,
} from '@material-ui/core';
import {makeStyles} from '@material-ui/core/styles';
import {Link, useHistory} from "react-router-dom";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import icons from './marker.svg';
import MapAppBar from "./layout/MapAppBar";
import ProfilePopover from "./layout/ProfilePopover";
import MapListDrawer from "./layout/MapListDrawer";
import CreateMapDialog from "./layout/CreateMapDialog";
import Mapbox from "./layout/Mapbox";


const MapEdition: React.FC = () => {
    const history = useHistory();

    const [isAuthenticationSession, toggleAuthenticationSession] = useState<boolean>();
    const [profile, setProfile] = useState<ProfileService>();
    const [map, setMap] = useState<MapService>();
    const [isDrawerOpen, toggleDrawerState] = useState<boolean>(false);
    const [isCreateMapDialogOpen, toggleCreateMapDialog] = useState<boolean>(false);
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
            const map = await getMap();
            setMap(map);
        }

        getAndSetMap();
    }, []);

    return (
        <div>
            <MapAppBar
                title={map ? map.name : ''}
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
                closeDrawer={() => toggleDrawerState(false)}
                openCreateMapDialog={() => toggleCreateMapDialog(true)}
            />

            <CreateMapDialog
                isCreateMapDialogOpen={isCreateMapDialogOpen}
                closeDialog={() => toggleCreateMapDialog(false)}
            />

            <Mapbox markers={map?.markers}/>
        </div>
    );
}

export default MapEdition;

