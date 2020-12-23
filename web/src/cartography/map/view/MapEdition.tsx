import React, {useState, useEffect} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useParams} from "react-router-dom";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {addMarkerToMap, deleteMarkerFromMap, getMap, Map, Marker} from '../map-service';
import MapAppBar from "./layout/MapAppBar";
import {ProfilePopover} from "../../cartographer";
import MapListDrawer from "./layout/MapListDrawer";
import CreateMapDialog from "./layout/CreateMapDialog";
import RenameMapDialog from "./layout/RenameMapDialog";
import Mapbox from "./layout/Mapbox";
import MarkerDrawer from "./layout/MarkerDrawer";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'

const useStyles = makeStyles((theme) => ({
    mapContainer: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            height: 'calc(100vh - 56px)',
        },
        [theme.breakpoints.up('sm')]: {
            height: 'calc(100vh - 64px)',
        },
    },
}));

export const Context = React.createContext<{refreshDisplayedMap: (map: Map) => void }>({
    refreshDisplayedMap: (map: Map) => {},
});

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [marker, openMarkerDrawer] = useState<Marker>();
    const [searchResult, displaySearchResultOnMap] = useState<Marker>();
    const [isMapListDrawerOpen, openMapListDrawer] = useState<boolean>(false);
    const [isCreateMapDialogOpen, toggleCreateMapDialog] = useState<boolean>(false);
    const [mapToRename, setMapToRename] = useState<Map>();
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement | null>(null);
    const isProfilePopoverOpen = Boolean(profilePopoverAnchor);

    const refreshDisplayedMap = (map: Map) => {
        if (mapId === map.mapId) {
            setMap(map);
        }
    }

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    const addMarker = async (marker: Marker) => {
        if (!map) return;
        try {
            const newMap = await addMarkerToMap(map, marker);
            displaySearchResultOnMap(undefined);
            setMap(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarker = async (marker: Marker) => {
        if (!map) return;
        try {
            const newMap = await deleteMarkerFromMap(map, marker);
            openMarkerDrawer(undefined);
            setMap(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    return (
        <Context.Provider value={{refreshDisplayedMap: refreshDisplayedMap}}>
            <div>
                <MapAppBar
                    title={map?.name}
                    openMapListDrawer={() => {
                        openMapListDrawer(!isMapListDrawerOpen);
                        openMarkerDrawer(undefined);
                    }}
                    openProfilePopover={(event) => setProfilePopoverAnchor(event.currentTarget)}
                />

                <ProfilePopover
                    isProfilePopoverOpen={isProfilePopoverOpen}
                    closeProfilePopover={() => setProfilePopoverAnchor(null)}
                    profilePopoverAnchor={profilePopoverAnchor}
                />

                <div className={classes.mapContainer}>
                    <MapListDrawer
                        isDrawerOpen={isMapListDrawerOpen}
                        refreshMapList={refreshMapList}
                        closeDrawer={() => openMapListDrawer(false)}
                        openCreateMapDialog={() => toggleCreateMapDialog(true)}
                        openRenameMapDialog={(map: Map) => setMapToRename(map)}
                    />

                    <MarkerDrawer
                        marker={marker}
                        readOnly={Boolean(mapId)}
                        addMarkerToMap={addMarker}
                        deleteMarkerFromMap={deleteMarker}
                        closeDrawer={() => openMarkerDrawer(undefined)}
                    />

                    <Mapbox
                        markers={map?.markers}
                        searchResult={searchResult}
                        openMarkerDrawer={(marker: Marker) => {
                            openMarkerDrawer(marker);
                        }}
                        clearSearchResult={() => {
                            openMarkerDrawer(undefined);
                            displaySearchResultOnMap(undefined)
                        }}
                        searchResultSelected={(marker: Marker) => {
                            openMapListDrawer(false)
                            openMarkerDrawer(marker);
                            displaySearchResultOnMap(marker);
                        }}
                    />
                </div>

                <CreateMapDialog
                    isCreateMapDialogOpen={isCreateMapDialogOpen}
                    closeDialog={() => toggleCreateMapDialog(false)}
                    onSuccessMapCreation={() => toggleRefreshMapList(!refreshMapList)}
                />

                <RenameMapDialog
                    map={mapToRename}
                    isRenameMapDialogOpen={Boolean(mapToRename)}
                    closeDialog={() => setMapToRename(undefined)}
                    onSuccessMapCreation={() => toggleRefreshMapList(!refreshMapList)}
                />
            </div>
        </Context.Provider>
    );
}

export default MapEdition;

