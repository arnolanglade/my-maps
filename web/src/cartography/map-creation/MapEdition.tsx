import React, {useState, useEffect, useContext} from 'react';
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
} from './map/use-cases/map';
import {
    Map,
} from "./map/domain/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../common/PageLayout";
import {Marker} from "./map/domain/marker";
import {
    CreateMapAction,
    EditMapAction, FilterMarkerAction,
    MapActionsContainer,
    OpenMapGalleryAction
} from "./map/MapActions";
import {AuthContext} from "../../application/auth";
import MapListDrawer from "./map/MapListDrawer";
import MarkerDrawer from "./map/MarkerDrawer";
import InteractiveMap from "./map/InteractiveMap";
import MapDialog from "./map/MapDialog";
import MarkerCategoryFilterDrawer from "./marker-category/MarkerCategoryFilterDrawer";

const MapEdition: React.FC = () => {
    const {formatMessage} = useIntl();
    const authContext = useContext(AuthContext);
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>();
    const [isFilterMarkerDrawerOpen, setFilterMarkerDrawerState] = useState<boolean>(false);
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [mapToEdit, setMapToEdit] = useState<Map>();
    const [mapToCreate, setMapToCreate] = useState<Map>();
    const [selectedMarker, setSelectedMarker] = useState<Marker>();
    const [searchResult, setSearchResult] = useState<Marker>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);
    const [isMarkerEditionModeEnabled, setMarkerEditionMode] = React.useState<boolean>(false);

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await getMap(mapId);
            setSelectedMap(map);
        })();
    }, [mapId]);

    if (!selectedMap) {
        return null;
    }

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        closeCreateMapDialog();
        closeMarkerDrawer();
        toggleRefreshMapList(!refreshMapList);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        history.push(`/maps/${createdMap.mapId()}`)
    }

    const editSelectedMap = async (map: Map): Promise<void> => {
        await editMap(map);
        setSelectedMap(map);
        closeEditMapDialog();
        toggleRefreshMapList(!refreshMapList);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenEdited'}));
    }

    const addMarkerOnSelectedMap = async (marker: Marker) => {
        try {
            const newMap = await addMarkerToMap(selectedMap.mapId(), marker);
            hideSearchResultFromMap();
            setSelectedMap(newMap);
            openMarkerDrawer(newMap.getLastAddedMarker());
            toast.success(formatMessage({id: 'cartography.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const editMarkerOnSelectedMap = async (marker: Marker) => {
        try {
            const newMap = await editMarkerOnMap(selectedMap.mapId(), marker);
            setSelectedMap(newMap);
            setMarkerEditionMode(false);
            toast.success(formatMessage({id: 'cartography.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const deleteMarkerFromSelectedMap = async (marker: Marker) => {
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

    const openMarkerDrawer = (marker: Marker | undefined): void => {
        setSelectedMarker(marker);
        setMapListDrawerState(false);
        setMarkerEditionMode(false);
    }

    const dragMarkerToNewLocationOnSelectedMap = (marker: Marker, newLatitude: number, newLongitude: number) => {
        setSelectedMap(selectedMap.moveMarkerToNewLocation(marker.markerId(), newLatitude, newLongitude));
        setSelectedMarker(marker.move(newLatitude, newLongitude));
        setSearchResult(searchResult?.move(newLatitude, newLongitude))
    }

    const closeCreateMapDialog = (): void => {
        setMapToCreate(undefined);
    }

    const closeEditMapDialog = (): void => {
        setMapToEdit(undefined);
    }

    const isDraggableMarker = (marker: Marker): boolean => {
        return selectedMarker?.markerId() === marker.markerId() && isMarkerEditionModeEnabled;
    }

    return (
        <>
            <PageLayout
                title={selectedMap.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                    closeMarkerDrawer();
                }}
            >

                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    refreshMapList={refreshMapList}
                    onCreateMapButtonClick={() => setMapToCreate(Map.create())}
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
                    map={selectedMap}
                    searchResult={searchResult}
                    isReadOnlyMap={false}
                    isDraggableMarker={isDraggableMarker}
                    onSearchResultClear={hideSearchResultFromMap}
                    onSearchResultSelect={(marker: Marker) => displaySearchResultOnMap(marker)}
                    onMarkerClick={openMarkerDrawer}
                    onMarkerDraggedToNewLocation={dragMarkerToNewLocationOnSelectedMap}
                    onManualMarkerAddition={(marker: Marker) => displaySearchResultOnMap(marker)}
                />

                <MapActionsContainer>
                    <CreateMapAction onClick={() => setMapToCreate(Map.create())} />
                    <EditMapAction onClick={() => setMapToEdit(selectedMap)} />
                    <FilterMarkerAction onClick={() => setFilterMarkerDrawerState(!isFilterMarkerDrawerOpen)}  />
                    {
                        authContext.isPremiumCartographer() &&
                        <OpenMapGalleryAction onClick={() => history.push(`/maps/${selectedMap.mapId()}/gallery`)} />
                    }
                </MapActionsContainer>
            </PageLayout>

            <MapDialog
                map={mapToCreate}
                onFormSubmission={createMap}
                onClose={closeCreateMapDialog}
            />

            <MapDialog
                map={mapToEdit}
                onFormSubmission={editSelectedMap}
                onClose={closeEditMapDialog}
            />
        </>
    );
}

export default MapEdition;

