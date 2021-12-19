import React, {useContext, useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {createNewMap, editMap, getMap,} from './map/use-cases/map';
import {Map} from "./map/domain/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../common/PageLayout";
import {MapActions,} from "./map/MapActions";
import {AuthContext} from "../../application/auth";
import MapListDrawer from "./map/MapListDrawer";
import {EditionMarkerDrawer} from "./map/MarkerDrawer";
import {InteractiveMap, InteractiveMapProvider} from "./map/InteractiveMap";
import MapDialog from "./map/MapDialog";
import {useMediaQuery, useTheme} from "@material-ui/core";
import {MapTitle} from "./map/MapTitle";
import MarkerCategoryFilterDrawer, {
    OpenMarkerCategoryFilterDrawerButton
} from "./marker-category/MarkerCategoryFilterDrawer";

const MapBoard: React.FC = () => {
    const {formatMessage} = useIntl();
    const authContext = useContext(AuthContext);
    const theme = useTheme();
    const isMobileDevice = useMediaQuery(theme.breakpoints.down('sm'));
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>();
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [mapToEdit, setMapToEdit] = useState<Map>();
    const [mapToCreate, setMapToCreate] = useState<Map>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);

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

    const closeCreateMapDialog = (): void => {
        setMapToCreate(undefined);
    }

    const closeEditMapDialog = (): void => {
        setMapToEdit(undefined);
    }

    return (
        <>
            <PageLayout
                title={<MapTitle map={selectedMap} />}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    refreshMapList={refreshMapList}
                    onCreateMapButtonClick={() => setMapToCreate(Map.create())}
                    onDrawerClose={() => setMapListDrawerState(false)}
                />

                <InteractiveMapProvider mapProvider={selectedMap}>
                    <OpenMarkerCategoryFilterDrawerButton />
                    <EditionMarkerDrawer close={isMapListDrawerOpen} />
                    <InteractiveMap onMarkerClick={() => setMapListDrawerState(false)} />
                    <MarkerCategoryFilterDrawer close={isMapListDrawerOpen} />
                </InteractiveMapProvider>

                <MapActions
                    isMobileDevice={isMobileDevice}
                    isPremiumCartographer={ authContext.isPremiumCartographer()}
                    onCreateMapActionClick={() => setMapToCreate(Map.create())}
                    onEditActionClick={() => setMapToEdit(selectedMap)}
                    onOpenGalleryActionClick={() => history.push(`/maps/${mapId}/gallery`)}
                />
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

export default MapBoard;

