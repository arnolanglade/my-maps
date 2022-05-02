import React, {useState} from 'react';
import {Map} from "../../domain/map/map";
import PageLayout from "../../../common/PageLayout";
import {CreateMapAction} from "../component/map/MapActions";
import {createNewMap} from "../../services/map";
import {toast} from "react-toastify";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import MapListDrawer from "../component/map/MapListDrawer";
import {MapWithoutMarker} from "../component/map/InteractiveMap";
import MapDialog from "../component/map/MapDialog";

const LandingPage: React.FC = () => {
    const history = useHistory();
    const {formatMessage} = useIntl();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [mapToCreate, setMapToCreate] = useState<Map>();

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        setMapToCreate(undefined);
        toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        history.push(`/maps/${createdMap.mapId()}`)
    }

    const openMapDialog = () => setMapToCreate(Map.create());

    return (
        <PageLayout
            onOpenMenu={() => {
                setMapListDrawerState(!isMapListDrawerOpen);
            }}
        >
            <MapListDrawer
                isDrawerOpened={isMapListDrawerOpen}
                onCreateMapButtonClick={openMapDialog}
                onDrawerClose={() => setMapListDrawerState(false)}
            />

            <MapWithoutMarker />

            <CreateMapAction onClick={openMapDialog} />

            <MapDialog
                map={mapToCreate}
                onFormSubmission={createMap}
                onClose={() => setMapToCreate(undefined)}
            />
        </PageLayout>
    );
}

export default LandingPage;

