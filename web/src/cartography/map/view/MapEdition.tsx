import React, {useState, useEffect, useCallback} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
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
} from '../use-case';
import {
    refreshMapViewportFromMap,
    Marker,
    MapViewport, MapClass, MarkerClass,
} from "../domain";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../../component/PageLayout";

const MapEdition: React.FC = () => {
    const {formatMessage} = useIntl();
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>()
    const [selectedMap, setSelectedMap] = useState<MapClass>();
    const [mapToEdit, setMapToEdit] = useState<MapClass>();
    const [selectedMarker, setSelectedMarker] = useState<MarkerClass>();
    const [searchResult, setSearchResult] = useState<MarkerClass>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [isCreateMapDialogOpen, setCreateMapDialogState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [isMapViewportInitialized, setMapViewportInitialized] = useState<boolean>(false);
    const [isMarkerEditionModeEnabled, setMarkerEditionMode] = React.useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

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

    const createMap = async (name: string, description: string): Promise<{ [key: string]: string } | undefined> => {
        try {
            const map = await createNewMap(name, description);
            setMapViewportInitialized(false);
            setCreateMapDialogState(false);
            toggleRefreshMapList(!refreshMapList);
            history.push(`/maps/${map.mapId()}`)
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

    const editSelectedMap = async (name: string, description: string): Promise<{ [key: string]: string } | undefined> => {
        if (!mapToEdit) return;
        try {
            await editMap(mapToEdit.mapId(), name, description);
            if (selectedMap && mapToEdit.isIdentifiedBy(selectedMap?.mapId()||'')) {
                setSelectedMap(selectedMap.edit(name, description));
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

    const addMarkerOnSelectedMap = async (marker: MarkerClass) => {
        if (!selectedMap) return;
        try {
            const newMap = await addMarkerToMap(selectedMap.mapId(), marker);
            hideSearchResultFromMap();
            setSelectedMap(newMap);
            setSelectedMarker(newMap.getLastAddedMarker());
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'identity.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const editMarkerOnSelectedMap = async (marker: MarkerClass) => {
        if (!selectedMap || !selectedMarker) return;
        try {
            const newMap = await editMarkerOnMap(selectedMap.mapId(), marker);
            setSelectedMap(newMap);
            setSelectedMarker(newMap.getMarkerById(selectedMarker.markerId()));
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'identity.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    const deleteMarkerFromSelectedMap = async (marker: MarkerClass) => {
        if (!selectedMap) return;
        try {
            const newMap = await deleteMarkerFromMap(selectedMap.mapId(), marker);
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

    const displaySearchResultOnMap = (marker: MarkerClass): void => {
        setSearchResult(marker);
        setSelectedMarker(marker);
        setMarkerEditionMode(true);
    }

    const closeMarkerDrawer = (): void => {
        setSelectedMarker(undefined);
        setMarkerEditionMode(false);
    }

    const openMarkerDrawer = (marker: MarkerClass): void => {
        setSelectedMarker(marker);
        setMapListDrawerState(false);
        setMarkerEditionMode(false);
    }

    const dragMarkerToNewLocationOnSelectedMap = (latitude: number, longitude: number) => {
        if (!selectedMap || !selectedMarker) return;

        setSelectedMap(selectedMap.moveMarkerToNewLocation(selectedMarker.markerId(), latitude, longitude));
        setSelectedMarker(selectedMarker.move(latitude, longitude));
    }

    const isDraggableMarker = (marker: MarkerClass): boolean => {
        return selectedMarker?.markerId() === marker.markerId() && isMarkerEditionModeEnabled;
    }

    return (
        <>
            <PageLayout
                title={selectedMap?.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                    closeMarkerDrawer();
                }}
            >
                <MapListDrawer
                    isDrawerOpen={isMapListDrawerOpen}
                    refreshMapList={refreshMapList}
                    openCreateMapDialog={() => setCreateMapDialogState(true)}
                    openEditMapDialog={(map: MapClass) => setMapToEdit(map)}
                    selectMap={() => setMapViewportInitialized(false)}
                    closeDrawer={() => setMapListDrawerState(false)}
                />

                <MarkerDrawer
                    marker={selectedMarker}
                    isMarkerEditionModeEnabled={isMarkerEditionModeEnabled}
                    onSwitchMarkerEditionMode={setMarkerEditionMode}
                    onAddMarkerToMap={addMarkerOnSelectedMap}
                    onEditMarkerOnMap={editMarkerOnSelectedMap}
                    onDeleteMarkerFromMap={deleteMarkerFromSelectedMap}
                />

                <InteractiveMap
                    markers={selectedMap?.markers()}
                    searchResult={searchResult}
                    mapViewport={mapViewport}
                    isEditable={Boolean(mapId)}
                    isDraggableMarker={isDraggableMarker}
                    onViewportChange={setMapViewport}
                    onSearchResultCleared={hideSearchResultFromMap}
                    onSearchResultSelected={(marker: MarkerClass) => displaySearchResultOnMap(marker)}
                    onMarkerClick={openMarkerDrawer}
                    onMarkerDraggedToNewLocation={dragMarkerToNewLocationOnSelectedMap}
                    onManualMarkerAddition={(marker: MarkerClass) => displaySearchResultOnMap(marker)}
                />
            </PageLayout>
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
        </>
    );
}

export default MapEdition;

