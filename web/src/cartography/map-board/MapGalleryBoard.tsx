import React, {useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import PageLayout from "../common/PageLayout";
import {Box, Button, ButtonGroup,} from '@material-ui/core';
import {AddAPhoto, Close} from '@material-ui/icons';
import {MapGallery} from "./map-gallery/domain/map-gallery";
import {getMapGallery, sendAssetsToMapGalleryConfig} from "./map-gallery/use-cases/map-gallery";
import MapListDrawer from "./map/MapListDrawer";
import DropzoneDialog from "./map-gallery/DropzoneDialog";
import AssetGallery from "./map-gallery/AssetGallery";

const MapGalleryBoard: React.FC = () => {
    const { formatMessage } = useIntl();
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>()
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

                <Box sx={{textAlign: 'right', margin: '20px 20px 20px 20px'}}>
                    <ButtonGroup>
                        <Button
                            variant="contained"
                            color="default"
                            startIcon={<Close />}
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
                
                <AssetGallery mapGallery={mapGallery} enableImageSelection={false} />
            </PageLayout>
        </>
    );
}

export default MapGalleryBoard;

