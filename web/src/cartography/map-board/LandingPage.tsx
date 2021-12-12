import React, {useState} from 'react';
import {Map} from "./map/domain/map";
import PageLayout from "../common/PageLayout";
import {CreateMapAction} from "./map/MapActions";
import {createNewMap} from "./map/use-cases/map";
import {toast} from "react-toastify";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import MapListDrawer from "./map/MapListDrawer";
import {MapWithoutMarker} from "./map/InteractiveMap";
import MapDialog from "./map/MapDialog";

const LandingPage: React.FC = () => {
    const history = useHistory();
    const {formatMessage} = useIntl();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [isCreationDialogOpened, setIsCreationDialogOpened] = useState<boolean>(false);

    const createMap = async (map: Map): Promise<void> => {
        const createdMap = await createNewMap(map);
        setIsCreationDialogOpened(false);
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

            <MapWithoutMarker />

            <CreateMapAction onClick={() => setIsCreationDialogOpened(true)} />

            <MapDialog
                open={isCreationDialogOpened}
                map={Map.create()}
                onFormSubmission={createMap}
                onClose={() => setIsCreationDialogOpened(false)}
            />
        </PageLayout>
    );
}

export default LandingPage;

