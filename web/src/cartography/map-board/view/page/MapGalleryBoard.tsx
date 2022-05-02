import React, {useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import PageLayout from "../../../common/PageLayout";
import {Box, Button, ButtonGroup,} from '@material-ui/core';
import {AddAPhoto, ArrowBackIos} from '@material-ui/icons';
import {MapGallery} from "../../domain/map-gallery/map-gallery";
import {getMapGallery, sendAssetsToMapGalleryConfig} from "../../services/map-gallery";
import MapListDrawer from "../component/map/MapListDrawer";
import DropzoneDialog from "../component/map-gallery/DropzoneDialog";
import AssetGallery from "../component/map-gallery/AssetGallery";

const MapGalleryBoard: React.FC = () => {
    const { formatMessage } = useIntl();
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>();
    const [mapGallery, setMapGallery] = useState<MapGallery>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [addAssetsDialogState, setAddAssetsDialogState] = useState<boolean>(false);

    useEffect(() => {
        (async (): Promise<void> => {
            const mapGallery = await getMapGallery(mapId);
            setMapGallery(mapGallery);
        })();
    }, [mapId]);

    const closeAddAssetsDialog = async (): Promise<void> => {
        const mapGallery = await getMapGallery(mapId);
        setMapGallery(mapGallery);
        setAddAssetsDialogState(false);
    };

    const openAddAssetsDialog = (): void => {
        setAddAssetsDialogState(true);
    };

    const closeMapListDrawer = (): void => {
        setMapListDrawerState(false);
    };

    if (!mapGallery) {
        return null;
    }

    return (
        <>
            <PageLayout
                title={mapGallery.mapName}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    onDrawerClose={closeMapListDrawer}
                />

                <Box sx={{textAlign: 'right', margin: '20px 5px'}}>
                    <ButtonGroup>
                        <Button
                            variant="contained"
                            color="default"
                            startIcon={<ArrowBackIos />}
                            onClick={() => { history.push(`/maps/${mapId}`) }}
                        >
                            {formatMessage({id: 'cartography.backToTheMap'})}
                        </Button>
                        <Button
                            variant="contained"
                            color="primary"
                            startIcon={<AddAPhoto />}
                            onClick={openAddAssetsDialog}
                        >
                            {formatMessage({id: 'cartography.addAssets'})}
                        </Button>
                    </ButtonGroup>
                </Box>

                <DropzoneDialog
                    open={addAssetsDialogState}
                    closeAddAssetsDialog={closeAddAssetsDialog}
                    getUploadParams={() => sendAssetsToMapGalleryConfig(mapId)}
                />
                
                <AssetGallery mapGallery={mapGallery} />
            </PageLayout>
        </>
    );
}

export default MapGalleryBoard;

