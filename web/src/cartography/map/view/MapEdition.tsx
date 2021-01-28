import React, {useState, useEffect, useCallback} from 'react';
import {useHistory} from 'react-router-dom';
import {makeStyles} from "@material-ui/core/styles";
import {useParams} from "react-router-dom";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {ProfilePopover} from "../../cartographer";
import {AppBar} from "../../../component";
import {
    MapListDrawer,
    CreateMapDialog,
    EditMapDialog,
    InteractiveMap,
    MarkerDrawer
} from "./layout";
import {
    addMarkerToMap,
    editMarkerOnMap,
    deleteMarkerFromMap,
    getMap,
    editMap,
    createNewMap,
    askForAllCategories,
} from '../use-case';
import {
    refreshMapViewportFromMap,
    Map,
    Marker,
    MapViewport, Category
} from "../domain";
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

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>()
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [mapToEdit, setMapToEdit] = useState<Map>();
    const [selectedMarker, setSelectedMarker] = useState<Marker>();
    const [searchResult, setSearchResult] = useState<Marker>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [isCreateMapDialogOpen, setCreateMapDialogState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [isMapViewportInitialized, setMapViewportInitialized] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement>();
    const [isMarkerEditionModeEnabled, setMarkerEditionMode] = React.useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await askForAllCategories();
            setCategories(categories);
        })()
    }, []);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setSelectedMap(map);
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
            refreshMapViewportFrom(selectedMap);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedMap, refreshMapViewportFrom]);

    const createMap = async (name: string, description: string): Promise<{ [key:string]:string }|undefined> => {
        try {
            const map = await createNewMap(name, description);
            setMapViewportInitialized(false);
            setCreateMapDialogState(false);
            toggleRefreshMapList(!refreshMapList);
            history.push(`/maps/${map.mapId}`)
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

    const editSelectedMap = async (name: string, description: string): Promise<{ [key:string]:string }|undefined> => {
        if (!mapToEdit) return;
        try {
            await editMap(mapToEdit.mapId, name, description);
            if (mapToEdit.mapId === selectedMap?.mapId) {
                selectedMap.name = name;
                setSelectedMap(selectedMap);
            }
            setMapToEdit(undefined);
            toggleRefreshMapList(!refreshMapList);
            toast.success(formatMessage({id: 'cartography.mapHaveBeenEdited'}));
        } catch (e) {
            const response = e.response;
            if (400 === response.status) {
                return response.data.errors;
            } else {
                toast.error(formatMessage({id: 'identity.formSubmissionError'}));
            }
        }
    }

    const addMarkerOnSelectedMap = async (marker: Marker) => {
        if (!selectedMap) return;
        try {
            const newMap = await addMarkerToMap(selectedMap, marker);
            hideSearchResultFromMap();
            setSelectedMap(newMap);
            setSelectedMarker(
                newMap.markers
                    .slice(-1)
                    .pop()
            );
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'identity.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const editMarkerOnSelectedMap = async (marker: Marker) => {
        if (!selectedMap) return;
        try {
            const newMap = await editMarkerOnMap(selectedMap, marker);
            setSelectedMap(newMap);
            setSelectedMarker(
                newMap.markers
                    .filter((marker: Marker) => marker.markerId === selectedMarker?.markerId)
                    .shift()
            );
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'identity.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarkerFromSelectedMap = async (marker: Marker) => {
        if (!selectedMap) return;
        try {
            const newMap = await deleteMarkerFromMap(selectedMap, marker);
            closeMarkerDrawer();
            setSelectedMap(newMap);
            toast.success(formatMessage({id: 'identity.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const hideSearchResultFromMap = (): void => {
        setSearchResult(undefined);
        setSelectedMarker(undefined);
        setMarkerEditionMode(false);
    }

    const displaySearchResultOnMap = (marker: Marker): void => {
        setSearchResult(marker);
        setSelectedMarker(marker);
        setMarkerEditionMode(true);
    }

    const closeMarkerDrawer = (): void => {
        setSelectedMarker(undefined);
        setMarkerEditionMode(false);
    }

    const openMarkerDrawer = (marker: Marker): void => {
        setSelectedMarker(marker);
        setMapListDrawerState(false);
        setMarkerEditionMode(false);
    }

    const dragMarkerToNewLocationOnSelectedMap = (latitude: number, longitude: number) => {
        if (!selectedMap || !selectedMarker) return;

        setSelectedMap({
            ...selectedMap,
            ...{
                markers: selectedMap.markers.map((marker: Marker) => {
                    if (selectedMarker?.markerId === marker.markerId) {
                        marker.latitude = latitude;
                        marker.longitude = longitude;
                    }

                    return marker;
                })
            }
        });

        setSelectedMarker({
            ...selectedMarker,
            ...{
                latitude: latitude,
                longitude: longitude,
            }
        });
    }

    const isDraggableMarker = (marker: Marker): boolean => {
        return selectedMarker?.markerId === marker.markerId && isMarkerEditionModeEnabled;
    }

    return (
        <div>
            <AppBar
                profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                title={selectedMap?.name}
                locale="en"
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                    closeMarkerDrawer();
                }}
                onLogout={() => {}}
                onLanguageSwitch={(language:string) => {}}
                // onOpenProfileClick={(event) => setProfilePopoverAnchor(event.currentTarget)}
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
                    openCreateMapDialog={() => setCreateMapDialogState(true)}
                    openEditMapDialog={(map: Map) => setMapToEdit(map)}
                    selectMap={() => setMapViewportInitialized(false)}
                    closeDrawer={() => setMapListDrawerState(false)}
                />

                <MarkerDrawer
                    marker={selectedMarker}
                    categories={categories}
                    isMarkerEditionModeEnabled={isMarkerEditionModeEnabled}
                    onSwitchMarkerEditionMode={setMarkerEditionMode}
                    onAddMarkerToMap={addMarkerOnSelectedMap}
                    onEditMarkerOnMap={editMarkerOnSelectedMap}
                    onDeleteMarkerFromMap={deleteMarkerFromSelectedMap}
                />

                <InteractiveMap
                    markers={selectedMap?.markers}
                    searchResult={searchResult}
                    mapViewport={mapViewport}
                    isEditable={Boolean(mapId)}
                    isDraggableMarker={isDraggableMarker}
                    onViewportChange={setMapViewport}
                    onSearchResultCleared={hideSearchResultFromMap}
                    onSearchResultSelected={(marker: Marker) => displaySearchResultOnMap(marker)}
                    onMarkerClick={openMarkerDrawer}
                    onMarkerDraggedToNewLocation={dragMarkerToNewLocationOnSelectedMap}
                    onManualMarkerAddition={(marker: Marker) => displaySearchResultOnMap(marker)}
                />
            </div>

            <CreateMapDialog
                isCreateMapDialogOpen={isCreateMapDialogOpen}
                onCreationFormSubmit={createMap}
                closeDialog={() => setCreateMapDialogState(false)}
            />

            <EditMapDialog
                map={mapToEdit}
                onRenamingFormSubmit={editSelectedMap}
                closeDialog={() => setMapToEdit(undefined)}
            />
        </div>
    );
}

export default MapEdition;

