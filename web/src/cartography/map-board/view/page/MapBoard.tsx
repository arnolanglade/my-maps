import React, {useContext, useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {getMap,} from '../../services/map';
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
import {InteractiveMapContext, InteractiveMapProvider} from "../component/map/InteractiveMapContext";

const MapBoard: React.FC<{map: Map}> = ({map}) => {
    const context = useContext(InteractiveMapContext);
    const authContext = useContext(AuthContext);
    const isMobileDevice = useIsMobileDevice();
    const history = useHistory();

    return (
        <>
            <PageLayout
                title={<MapTitle map={context.map} />}
                onOpenMenu={context.toggleMapListDrawer}
            >
                <MapListDrawer
                    maps={context.maps}
                    isDrawerOpened={context.isMapListOpened}
                    onCreateMapButtonClick={context.openMapCreationDialog}
                    onDrawerClose={context.closeMapListDrawer}
                />

                <OpenMarkerCategoryFilterDrawerButton />
                <EditionMarkerDrawer />
                <InteractiveMap onMarkerClick={() => context.closeMarkerDrawer} />
                <MarkerCategoryFilterDrawer />

                <MapActions
                    isMobileDevice={isMobileDevice}
                    isPremiumCartographer={authContext.isPremiumCartographer()}
                    onCreateMapActionClick={context.openMapCreationDialog}
                    onEditActionClick={context.openMapEditionDialog}
                    onOpenGalleryActionClick={() => history.push(`/maps/${context.map.mapId()}/gallery`)}
                />
            </PageLayout>

            {context.mapProperties &&
                <MapDialog
                    map={context.mapProperties}
                    onFormSubmission={context.saveMapProperties}
                    onClose={context.closeMapDialog}
                />
            }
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
        <InteractiveMapProvider openedMap={openedMap} isReadOnlyMap={false}>
            <MapBoard map={openedMap} />
        </InteractiveMapProvider>
    );
}
