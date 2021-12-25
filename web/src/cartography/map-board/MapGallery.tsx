import React, {useContext, useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import PageLayout from "../common/PageLayout";
import {Box, Button, ButtonGroup,} from '@material-ui/core';
import {AddAPhoto, Close} from '@material-ui/icons';
import {Map} from "./map/domain/map";
import {getMap} from './map/use-cases/map';
import {Gallery, GalleryItem} from "./map-gallery/domain/map-gallery";
import {AuthContext} from "../../application/auth";
import {getMapGallery, sendMediaToMapGalleryConfig} from "./map-gallery/use-cases/map-gallery";
import MapListDrawer from "./map/MapListDrawer";
import DropzoneDialog from "./map-gallery/DropzoneDialog";
import MediaGallery from "./map-gallery/MediaGallery";

const MapGallery: React.FC = () => {
    const { formatMessage } = useIntl();
    const authContext = useContext(AuthContext);
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [mapGallery, setMapGallery] = useState<Gallery>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [addMediaDialogState, setAddMediaDialogState] = useState<boolean>(false);

    useEffect(() => {
        if (!authContext.isPremiumCartographer()) {
            history.push('/maps')
            return;
        }

        (async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);

            const mapGallery = await getMapGallery(mapId);
            setMapGallery(mapGallery);
        })();
    }, [mapId, authContext, history]);

    const closeAddMediaDialog = async (): Promise<void> => {
        const mapGallery = await getMapGallery(mapId);
        setMapGallery(mapGallery);
        setAddMediaDialogState(false);
    };

    const openAddMediaDialog = (): void => {
        setAddMediaDialogState(true);
    };

    const closeMapListDrawer = (): void => {
        setMapListDrawerState(false);
    };

    return (
        <>
            <PageLayout
                title={map?.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    onDrawerClose={closeMapListDrawer}
                />

                <Box sx={{textAlign: 'right', margin: '20px 20px 20px 20px'}}>
                    <ButtonGroup>
                        <Button
                            variant="contained"
                            color="default"
                            startIcon={<Close />}
                            onClick={() => { history.push(`/maps/${map?.mapId()}`) }}
                        >
                            {formatMessage({id: 'cartography.backToTheMap'})}
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddAPhoto />}
                            onClick={openAddMediaDialog}
                        >
                            {formatMessage({id: 'cartography.addMedia'})}
                        </Button>
                    </ButtonGroup>
                </Box>

                <DropzoneDialog
                    open={addMediaDialogState}
                    closeAddMediaDialog={closeAddMediaDialog}
                    getUploadParams={() => sendMediaToMapGalleryConfig(map)}
                />
                
                <MediaGallery mapGallery={mapGallery} />
            </PageLayout>
        </>
    );
}

export default MapGallery;

