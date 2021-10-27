import React, {useState} from 'react';
import {Map, MapViewport} from "./map/domain/map";
import PageLayout from "../common/PageLayout";
import {CreateMapAction, MapActionsContainer} from "./map/MapActions";
import {createNewMap} from "./map/use-cases/map";
import {toast} from "react-toastify";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import MapListDrawer from "./map/MapListDrawer";
import InteractiveMap from "./map/InteractiveMap";
import MapDialog from "./map/MapDialog";

const MapWithoutAnyMarker: React.FC = () => {
    const history = useHistory();
    const {formatMessage} = useIntl();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [mapToCreate, setMapToCreate] = useState<Map>();
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        setMapToCreate(undefined);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        history.push(`/maps/${createdMap.mapId()}`)
    }

    return (
        <PageLayout
            onOpenMenu={() => {
                setMapListDrawerState(!isMapListDrawerOpen);
            }}
        >
            <MapListDrawer
                isDrawerOpened={isMapListDrawerOpen}
                onDrawerClose={() => setMapListDrawerState(false)}
            />

            <InteractiveMap
                mapViewport={mapViewport}
                isReadOnlyMap={true}
                onViewportChange={setMapViewport}
            />

            <MapActionsContainer>
                <CreateMapAction onClick={() => setMapToCreate(Map.create())} />
            </MapActionsContainer>

            <MapDialog
                map={mapToCreate}
                onFormSubmission={createMap}
                onClose={() => setMapToCreate(undefined)}
            />
        </PageLayout>
    );
}

export default MapWithoutAnyMarker;

