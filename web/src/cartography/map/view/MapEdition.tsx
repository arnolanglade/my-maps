import React, {useState, useEffect, useCallback} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useParams} from "react-router-dom";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {
    addMarkerToMap,
    editMarkerOnMap,
    refreshMapViewportFromMap,
    deleteMarkerFromMap,
    getMap,
    Map,
    Marker
} from '../map-service';
import MapAppBar from "./layout/MapAppBar";
import {ProfilePopover} from "../../cartographer";
import MapListDrawer from "./layout/MapListDrawer";
import CreateMapDialog from "./layout/CreateMapDialog";
import RenameMapDialog from "./layout/RenameMapDialog";
import InteractiveMap from "./layout/InteractiveMap";
import MarkerDrawer from "./layout/MarkerDrawer";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import {WebMercatorViewportOptions} from "viewport-mercator-project";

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

export const MapContext = React.createContext<{
    selectedMarker?: Marker,
    openMarkerDrawer: (marker: Marker) => void,
    closeMarkerDrawer: () => void,
    isDraggableMarker: (marker: Marker) => boolean,
    dragMarkerToNewLocation: (latitude: number, longitude: number) => void,
}>({
    selectedMarker: undefined,
    openMarkerDrawer: (marker: Marker) => {},
    closeMarkerDrawer: () => {},
    isDraggableMarker: (marker: Marker): boolean => false,
    dragMarkerToNewLocation: (latitude: number, longitude: number) => {},
});

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [mapToDisplay, displayMap] = useState<Map>();
    const [mapToRename, setMapToRename] = useState<Map>();
    const [markerToDisplay, openMarkerDrawer] = useState<Marker>();
    const [searchResult, displaySearchResultOnMap] = useState<Marker>();
    const [isMapListDrawerOpen, openMapListDrawer] = useState<boolean>(false);
    const [isCreateMapDialogOpen, openCreateMapDialog] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [isMapViewportInitialized, setMapViewportInitialized] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement>();
    const [isMarkerEditionModeEnabled, setMarkerEditionMode] = React.useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<WebMercatorViewportOptions>({
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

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

    const refreshMapViewportFrom = useCallback((mapToDisplay) => {
        if (mapToDisplay) {
            setMapViewport(refreshMapViewportFromMap(mapViewport, mapToDisplay));
            setMapViewportInitialized(true);
        }
    }, [mapViewport]);

    useEffect(() => {
        if (!isMapViewportInitialized) {
            refreshMapViewportFrom(mapToDisplay);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [mapToDisplay, refreshMapViewportFrom]);


    useEffect(() => {
        if (!isMarkerEditionModeEnabled) {
            setMarkerEditionMode(markerToDisplay && !markerToDisplay?.addedToMap && Boolean(mapId)||false);
        }
    }, [isMarkerEditionModeEnabled, markerToDisplay, mapId]);

    const addMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await addMarkerToMap(mapToDisplay, marker);
            displaySearchResultOnMap(undefined);
            displayMap(newMap);
            openMarkerDrawer(
                newMap.markers
                    .filter((marker: Marker) => marker.markerId === markerToDisplay?.markerId)
                    .shift()
            );
            toast.success(formatMessage({id: 'identity.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const editMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await editMarkerOnMap(mapToDisplay, marker);
            displayMap(newMap);
            openMarkerDrawer(
                newMap.markers
                    .filter((marker: Marker) => marker.markerId === markerToDisplay?.markerId)
                    .shift()
            );
            toast.success(formatMessage({id: 'identity.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await deleteMarkerFromMap(mapToDisplay, marker);
            openMarkerDrawer(undefined);
            displayMap(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const mapContext = {
        selectedMarker: markerToDisplay,
        openMarkerDrawer: (marker: Marker) => {
            openMarkerDrawer(marker);
        },
        closeMarkerDrawer:() => {
            openMarkerDrawer(undefined);
            setMarkerEditionMode(false);
            // todo: reset the marker position
        },
        isDraggableMarker: (marker: Marker): boolean => {
            return markerToDisplay?.markerId === marker.markerId && isMarkerEditionModeEnabled;
        },
        dragMarkerToNewLocation: (latitude: number, longitude: number) => {
            if (!mapToDisplay || !markerToDisplay) return;

            displayMap({
                ...mapToDisplay,
                ...{
                    markers: mapToDisplay.markers.map((marker: Marker) => {
                        if (markerToDisplay?.markerId === marker.markerId) {
                            marker.latitude = latitude;
                            marker.longitude = longitude;
                        }

                        return marker;
                    })
                }
            });

            openMarkerDrawer({
                ...markerToDisplay,
                ...{
                    latitude: latitude,
                    longitude: longitude,
                }
            });
        }
    }

    return (
        <MapContext.Provider value={mapContext}>
        <Context.Provider value={{renameMap: renameMap}}>
            <div>
                <MapAppBar
                    title={mapToDisplay?.name}
                    openMapListDrawer={() => {
                        openMapListDrawer(!isMapListDrawerOpen);
                        openMarkerDrawer(undefined);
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
                        openCreateMapDialog={() => openCreateMapDialog(true)}
                        openRenameMapDialog={(map: Map) => setMapToRename(map)}
                        selectMap={() => setMapViewportInitialized(false)}
                        closeDrawer={() => openMapListDrawer(false)}
                    />

                    <MarkerDrawer
                        marker={markerToDisplay}
                        isMarkerEditionModeEnabled={isMarkerEditionModeEnabled}
                        onSwitchToMarkerEditionButtonClick={setMarkerEditionMode}
                        addMarkerToMap={addMarker}
                        editMarker={editMarker}
                        deleteMarkerFromMap={deleteMarker}
                    />

                    <InteractiveMap
                        markers={mapToDisplay?.markers}
                        searchResult={searchResult}
                        onViewportChange={setMapViewport}
                        mapViewport={mapViewport}
                        clearSearchResult={() => {
                            openMarkerDrawer(undefined);
                            displaySearchResultOnMap(undefined);
                        }}
                        searchResultSelected={(marker: Marker) => {
                            openMarkerDrawer(marker);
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
        </MapContext.Provider>
    );
}

export default MapEdition;

