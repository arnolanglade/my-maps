import React, {useState, useEffect, useCallback, useContext} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {
    addMarkerToMap,
    editMarkerOnMap,
    deleteMarkerFromMap,
    getMap,
    editMap,
    createNewMap,
} from '../use-cases/map';
import {
    MapViewport,
    Map,
} from "../domain/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../../../common/PageLayout";
import {Cartographer} from "../../cartographer/domain";
import {Marker} from "../domain/marker";
import {
    CreateMapAction,
    EditMapAction,
    MapActionsContainer,
    OpenMapGalleryAction
} from "./MapActions";
import {AuthContext} from "../../../../application/auth";
import MapListDrawer from "./map-list/MapListDrawer";
import MarkerDrawer from "./marker/MarkerDrawer";
import InteractiveMap from "./InteractiveMap";
import MapDialog from "./MapDialog";

const MapEdition: React.FC = () => {
    const {formatMessage} = useIntl();
    const authContext = useContext(AuthContext);
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>()
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [mapToEdit, setMapToEdit] = useState<Map>();
    const [mapToCreate, setMapToCreate] = useState<Map>();
    const [selectedMarker, setSelectedMarker] = useState<Marker>();
    const [searchResult, setSearchResult] = useState<Marker>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [isMapViewportInitialized, setMapViewportInitialized] = useState<boolean>(false);
    const [isMarkerEditionModeEnabled, setMarkerEditionMode] = React.useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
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
            setMapViewport(mapToDisplay.refreshViewport(mapViewport));
            setMapViewportInitialized(true);
        }
    }, [mapViewport]);

    useEffect(() => {
        if (!isMapViewportInitialized) {
            refreshMapViewportFrom(selectedMap);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedMap, refreshMapViewportFrom]);

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        setMapViewportInitialized(false);
        setMapToCreate(undefined);
        toggleRefreshMapList(!refreshMapList);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        history.push(`/maps/${createdMap.mapId()}`)
    }

    const editSelectedMap = async (map: Map): Promise<void> => {
        if (!mapToEdit) return;
        await editMap(map);
        if (selectedMap && mapToEdit.isIdentifiedBy(selectedMap?.mapId()||'')) {
            setSelectedMap(selectedMap.edit(
                map.name(),
                map.description(),
                map.cartographersAllowedToEditMap().map((cartographer: Cartographer): string => cartographer.username),
                map.accessibleThroughLink()
            ));
        }
        setMapToEdit(undefined);
        toggleRefreshMapList(!refreshMapList);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenEdited'}));
    }

    const addMarkerOnSelectedMap = async (marker: Marker) => {
        if (!selectedMap) return;
        try {
            const newMap = await addMarkerToMap(selectedMap.mapId(), marker);
            hideSearchResultFromMap();
            setSelectedMap(newMap);
            setSelectedMarker(newMap.getLastAddedMarker());
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'cartography.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const editMarkerOnSelectedMap = async (marker: Marker) => {
        if (!selectedMap || !selectedMarker) return;
        try {
            const newMap = await editMarkerOnMap(selectedMap.mapId(), marker);
            setSelectedMap(newMap);
            setSelectedMarker(newMap.getMarkerById(selectedMarker.markerId()));
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'cartography.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const deleteMarkerFromSelectedMap = async (marker: Marker) => {
        if (!selectedMap) return;
        try {
            const newMap = await deleteMarkerFromMap(selectedMap.mapId(), marker);
            closeMarkerDrawer();
            setSelectedMap(newMap);
            toast.success(formatMessage({id: 'cartography.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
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
        setSelectedMap(selectedMap?.moveMarkerToNewLocation(selectedMarker?.markerId()||'', latitude, longitude));
        setSelectedMarker(selectedMarker?.move(latitude, longitude));
        setSearchResult(searchResult?.move(latitude, longitude))
    }

    const isDraggableMarker = (marker: Marker): boolean => {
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
                    isDrawerOpened={isMapListDrawerOpen}
                    refreshMapList={refreshMapList}
                    onCreateMapButtonClick={() => setMapToCreate(Map.create())}
                    onMapSelect={() => setMapViewportInitialized(false)}
                    onDrawerClose={() => setMapListDrawerState(false)}
                />

                <MarkerDrawer
                    marker={selectedMarker}
                    onMarkerUpdate={setSelectedMarker}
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
                    isReadOnlyMap={false}
                    isDraggableMarker={isDraggableMarker}
                    onViewportChange={setMapViewport}
                    onSearchResultClear={hideSearchResultFromMap}
                    onSearchResultSelect={(marker: Marker) => displaySearchResultOnMap(marker)}
                    onMarkerClick={openMarkerDrawer}
                    onMarkerDraggedToNewLocation={dragMarkerToNewLocationOnSelectedMap}
                    onManualMarkerAddition={(marker: Marker) => displaySearchResultOnMap(marker)}
                />

                <MapActionsContainer>
                    <CreateMapAction onClick={() => setMapToCreate(Map.create())} />
                    <EditMapAction onClick={() => setMapToEdit(selectedMap)} />
                    {
                        authContext.isPremiumCartographer() &&
                        <OpenMapGalleryAction onClick={() => history.push('/maps/'+selectedMap?.mapId()+'/gallery')} />
                    }
                </MapActionsContainer>
            </PageLayout>

            <MapDialog
                map={mapToCreate}
                onFormSubmission={createMap}
                onClose={() => setMapToCreate(undefined)}
            />

            <MapDialog
                map={mapToEdit}
                onFormSubmission={editSelectedMap}
                onClose={() => setMapToEdit(undefined)}
            />
        </>
    );
}

export default MapEdition;

