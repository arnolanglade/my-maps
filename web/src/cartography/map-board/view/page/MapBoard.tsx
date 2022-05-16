import React, {useContext, useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {createNewMap, editMap, getMap,} from '../../services/map';
import {Map} from "../../domain/map/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../../../common/PageLayout";
import {MapActions,} from "../component/map/MapActions";
import {AuthContext} from "../../../../application/auth";
import MapListDrawer from "../component/map/MapListDrawer";
import {EditionMarkerDrawer} from "../component/map/marker/MarkerDrawer";
import {InteractiveMap} from "../component/map/InteractiveMap";
import MapDialog from "../component/map/MapDialog";
import {MapTitle} from "../component/map/MapTitle";
import MarkerCategoryFilterDrawer, {
    OpenMarkerCategoryFilterDrawerButton
} from "../component/marker-category/MarkerCategoryFilterDrawer";
import {useIsMobileDevice} from "../../../common";
import {InteractiveMapProvider} from "../component/map/InteractiveMapContext";

const MapBoard: React.FC<{map: Map}> = ({map}) => {
    const [openedMap, setOpenedMap] = useState<Map>(map);
    const {formatMessage} = useIntl();
    const authContext = useContext(AuthContext);
    const isMobileDevice = useIsMobileDevice();
    const history = useHistory();
    const {mapId} = useParams<{ mapId: string }>();
    const [mapToEdit, setMapToEdit] = useState<Map>();
    const [mapToCreate, setMapToCreate] = useState<Map>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [refreshMapList, toggleRefreshMapList] = useState<boolean>(false);

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        closeCreateMapDialog();
        toggleRefreshMapList(!refreshMapList);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        history.push(`/maps/${createdMap.mapId()}`)
    }

    const editSelectedMap = async (map: Map): Promise<void> => {
        await editMap(map);
        setOpenedMap(map);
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
                title={<MapTitle map={openedMap} />}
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

                <InteractiveMapProvider openedMap={openedMap}>
                    <OpenMarkerCategoryFilterDrawerButton />
                    <EditionMarkerDrawer close={isMapListDrawerOpen} />
                    <InteractiveMap onMarkerClick={() => setMapListDrawerState(false)} />
                    <MarkerCategoryFilterDrawer close={isMapListDrawerOpen} />
                </InteractiveMapProvider>

                <MapActions
                    isMobileDevice={isMobileDevice}
                    isPremiumCartographer={ authContext.isPremiumCartographer()}
                    onCreateMapActionClick={() => setMapToCreate(Map.create())}
                    onEditActionClick={() => setMapToEdit(openedMap)}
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
};

export default () => {
    const {mapId} = useParams<{ mapId: string }>();
    const [openedMap, setOpenedMap] = useState<Map>();

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await getMap(mapId);
            setOpenedMap(map);
        })();
    }, [mapId]);

    if (!openedMap) {
        return null;
    }

    return (
        <InteractiveMapProvider openedMap={openedMap}>
            <MapBoard map={openedMap} />
        </InteractiveMapProvider>
    );
}
