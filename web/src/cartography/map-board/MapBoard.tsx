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
import {InteractiveMap, InteractiveMapContext, InteractiveMapProvider} from "./map/InteractiveMap";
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
    const [isEditionDialogOpened, setIsEditionDialogOpened] = useState<boolean>(false);
    const [isCreationDialogOpened, setIsCreationDialogOpened] = useState<boolean>(false);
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
        closeEditMapDialog();
        toggleRefreshMapList(!refreshMapList);
    }

    const closeCreateMapDialog = (): void => {
        setIsCreationDialogOpened(false);
    }

    const closeEditMapDialog = (): void => {
        setIsEditionDialogOpened(false);
    }

    return (
        <InteractiveMapProvider mapProvider={getMap}>
            <PageLayout
                title={
                    <InteractiveMapContext.Consumer>
                        {({map}) => <MapTitle map={map} />}
                    </InteractiveMapContext.Consumer>
                }
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    refreshMapList={refreshMapList}
                    onCreateMapButtonClick={() => setIsCreationDialogOpened(true)}
                    onDrawerClose={() => setMapListDrawerState(false)}
                />

                <OpenMarkerCategoryFilterDrawerButton />
                <EditionMarkerDrawer close={isMapListDrawerOpen} />
                <InteractiveMap onMarkerClick={() => setMapListDrawerState(false)} />
                <MarkerCategoryFilterDrawer close={isMapListDrawerOpen} />

                <MapActions
                    isMobileDevice={isMobileDevice}
                    isPremiumCartographer={ authContext.isPremiumCartographer()}
                    onCreateMapActionClick={() => setIsCreationDialogOpened(true)}
                    onEditActionClick={() => setIsEditionDialogOpened(true)}
                    onOpenGalleryActionClick={() => history.push(`/maps/${mapId}/gallery`)}
                />
            </PageLayout>

            <MapDialog
                open={isCreationDialogOpened}
                map={Map.create()}
                onFormSubmission={createMap}
                onClose={closeCreateMapDialog}
            />

            <InteractiveMapContext.Consumer>
                {({map}) =>
                    <MapDialog
                        open={isEditionDialogOpened}
                        map={map}
                        onFormSubmission={editSelectedMap}
                        onClose={closeEditMapDialog}
                    />
                }
            </InteractiveMapContext.Consumer>

        </InteractiveMapProvider>
    );
}

export default MapBoard;

