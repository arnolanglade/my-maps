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
    Marker,
    renameMap,
    createNewMap,
} from '../map-service';
import {ProfilePopover} from "../../cartographer";
import MapAppBar from "./layout/MapAppBar";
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

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [mapToDisplay, setMapToDisplay] = useState<Map>();
    const [mapToRename, setMapToRename] = useState<Map>();
    const [markerToDisplay, setMarkerToDisplay] = useState<Marker>();
    const [searchResult, setSearchResult] = useState<Marker>();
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

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMapToDisplay(map);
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

    const createMap = async (name: string): Promise<{ [key:string]:string }|undefined> => {
        if (!mapToDisplay) return;
        try {
            await createNewMap(name);
            openCreateMapDialog(false);
            toggleRefreshMapList(!refreshMapList);
            toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        } catch (e) {
            const response = e.response;
            if (400 === response.status) {
                return response.data.errors;
            } else {
                toast.error(formatMessage({id: 'identity.formSubmissionError'}));
            }
        }
    }

    const renameSelectedMap = async (name: string): Promise<{ [key:string]:string }|undefined> => {
        if (!mapToRename || !mapToDisplay) return;
        try {
            await renameMap(mapToRename.mapId, name);
            if (mapToRename.mapId === mapToDisplay.mapId) {
                mapToDisplay.name = name;
                setMapToDisplay(mapToDisplay);
            }
            setMapToRename(undefined);
            toggleRefreshMapList(!refreshMapList);
            toast.success(formatMessage({id: 'cartography.mapHaveBeenRenamed'}));
        } catch (e) {
            const response = e.response;
            if (400 === response.status) {
                return response.data.errors;
            } else {
                toast.error(formatMessage({id: 'identity.formSubmissionError'}));
            }
        }
    }

    const addMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await addMarkerToMap(mapToDisplay, marker);
            hideSearchResult();
            setMapToDisplay(newMap);
            setMarkerToDisplay(
                newMap.markers
                    .slice(-1)
                    .pop()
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
            setMapToDisplay(newMap);
            setMarkerToDisplay(
                newMap.markers
                    .filter((marker: Marker) => marker.markerId === markerToDisplay?.markerId)
                    .shift()
            );
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'identity.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarker = async (marker: Marker) => {
        if (!mapToDisplay) return;
        try {
            const newMap = await deleteMarkerFromMap(mapToDisplay, marker);
            closeMarkerDrawer();
            setMapToDisplay(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const hideSearchResult = (): void => {
        setSearchResult(undefined);
        setMarkerToDisplay(undefined);
    }

    const displaySearchResult = (marker: Marker): void => {
        setSearchResult(marker);
        setMarkerToDisplay(marker);
    }

    const closeMarkerDrawer = (): void => {
        setMarkerToDisplay(undefined);
        setMarkerEditionMode(false);
    }

    const openMarkerDrawer = (marker: Marker): void => {
        setMarkerToDisplay(marker);
    }

    const dragMarkerToNewLocation = (latitude: number, longitude: number) => {
        if (!mapToDisplay || !markerToDisplay) return;

        setMapToDisplay({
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

        setMarkerToDisplay({
            ...markerToDisplay,
            ...{
                latitude: latitude,
                longitude: longitude,
            }
        });
    }

    const isDraggableMarker = (marker: Marker): boolean => {
        return markerToDisplay?.markerId === marker.markerId && isMarkerEditionModeEnabled;
    }

    return (
        <div>
            <MapAppBar
                title={mapToDisplay?.name}
                openMapListDrawer={() => {
                    openMapListDrawer(!isMapListDrawerOpen);
                    closeMarkerDrawer();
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
                    mapViewport={mapViewport}
                    isDraggableMarker={isDraggableMarker}
                    onViewportChange={setMapViewport}
                    clearSearchResult={hideSearchResult}
                    searchResultSelected={(marker: Marker) => displaySearchResult(marker)}
                    onMarkerClick={openMarkerDrawer}
                    onMarkerDraggedToNewLocation={dragMarkerToNewLocation}
                />
            </div>

            <CreateMapDialog
                isCreateMapDialogOpen={isCreateMapDialogOpen}
                onCreationFormSubmit={createMap}
                closeDialog={() => openCreateMapDialog(false)}
            />

            <RenameMapDialog
                map={mapToRename}
                onRenamingFormSubmit={renameSelectedMap}
                closeDialog={() => setMapToRename(undefined)}
            />
        </div>
    );
}

export default MapEdition;

