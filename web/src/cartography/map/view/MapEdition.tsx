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

export const Context = React.createContext<{renameMap: (mapIdToRename: string, name: string) => void }>({
    renameMap: (mapIdToRename: string, name: string) => {},
});

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [mapToDisplay, displayMap] = useState<Map>();
    const [mapToRename, setMapToRename] = useState<Map>();
    const [markerToDisplay, displayMarker] = useState<Marker>();
    const [searchResult, displaySearchResultOnMap] = useState<Marker>();
    const [isMapListDrawerOpen, openMapListDrawer] = useState<boolean>(false);
    const [isCreateMapDialogOpen, openCreateMapDialog] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement>();

    const renameMap = (mapIdToRename: string, name: string) => {
        if (mapId === mapIdToRename && mapToDisplay) {
            mapToDisplay.name = name;
            displayMap(mapToDisplay);
        }
    }

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            displayMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    const addMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await addMarkerToMap(mapToDisplay, marker);
            displaySearchResultOnMap(undefined);
            displayMap(newMap);
            displayMarker(
                newMap.markers
                    .filter((marker: Marker) => marker.markerId === markerToDisplay?.markerId)
                    .shift()
            );
            toast.success(formatMessage({id: 'identity.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await deleteMarkerFromMap(mapToDisplay, marker);
            displayMarker(undefined);
            displayMap(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    return (
        <Context.Provider value={{renameMap: renameMap}}>
            <div>
                <MapAppBar
                    title={mapToDisplay?.name}
                    openMapListDrawer={() => {
                        openMapListDrawer(!isMapListDrawerOpen);
                        displayMarker(undefined);
                    }}
                    openProfilePopover={(event) => setProfilePopoverAnchor(event.currentTarget)}
                />

                <ProfilePopover
                    isProfilePopoverOpen={Boolean(profilePopoverAnchor)}
                    closeProfilePopover={() => setProfilePopoverAnchor(undefined)}
                    profilePopoverAnchor={profilePopoverAnchor}
                />

                <div className={classes.mapContainer}>
                    <MapListDrawer
                        isDrawerOpen={isMapListDrawerOpen}
                        refreshMapList={refreshMapList}
                        closeDrawer={() => openMapListDrawer(false)}
                        openCreateMapDialog={() => openCreateMapDialog(true)}
                        openRenameMapDialog={(map: Map) => setMapToRename(map)}
                    />

                    <MarkerDrawer
                        marker={markerToDisplay}
                        readOnly={!Boolean(mapId)}
                        addMarkerToMap={addMarker}
                        deleteMarkerFromMap={deleteMarker}
                        closeDrawer={() => displayMarker(undefined)}
                    />

                    <Mapbox
                        markers={mapToDisplay?.markers}
                        searchResult={searchResult}
                        openMarkerDrawer={(marker: Marker) => {
                            displayMarker(marker);
                        }}
                        clearSearchResult={() => {
                            displayMarker(undefined);
                            displaySearchResultOnMap(undefined);
                        }}
                        searchResultSelected={(marker: Marker) => {
                            openMapListDrawer(false);
                            displayMarker(marker);
                            displaySearchResultOnMap(marker);
                        }}
                    />
                </div>

                <CreateMapDialog
                    isCreateMapDialogOpen={isCreateMapDialogOpen}
                    closeDialog={() => openCreateMapDialog(false)}
                    onSuccessMapCreation={() => toggleRefreshMapList(!refreshMapList)}
                />

                <RenameMapDialog
                    map={mapToRename}
                    isRenameMapDialogOpen={Boolean(mapToRename)}
                    closeDialog={() => setMapToRename(undefined)}
                    onSuccessMapRenaming={() => toggleRefreshMapList(!refreshMapList)}
                />
            </div>
        </Context.Provider>
    );
}

export default MapEdition;

