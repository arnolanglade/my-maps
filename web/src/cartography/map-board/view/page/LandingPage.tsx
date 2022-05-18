import React, {useContext} from 'react';
import {CreateMapAction} from "../component/map/MapActions";
import {useParams} from "react-router-dom";
import MapListDrawer from "../component/map/MapListDrawer";
import {MapWithoutMarker} from "../component/map/InteractiveMap";
import MapDialog from "../component/map/MapDialog";
import {PageLayout} from "../../../common";
import {InteractiveMapContext, InteractiveMapProvider} from "../component/map/InteractiveMapContext";

const LandingPage: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <PageLayout onOpenMenu={context.toggleMapListDrawer}>
            <MapListDrawer
                maps={context.maps}
                isDrawerOpened={context.isMapListOpened}
                onCreateMapButtonClick={context.openMapCreationDialog}
                onDrawerClose={context.closeMapListDrawer}
            />

            <MapWithoutMarker />

            <CreateMapAction onClick={context.openMapCreationDialog} />

            {context.mapProperties &&
                <MapDialog
                    map={context.mapProperties}
                    onFormSubmission={context.saveMapProperties}
                    onClose={context.closeMapDialog}
                />
            }
        </PageLayout>
    );
}

export default () => {
    const {mapId} = useParams<{ mapId: string }>();

    return (
        <InteractiveMapProvider mapId={mapId} isReadOnlyMap={false}>
            <LandingPage />
        </InteractiveMapProvider>
    );
}


