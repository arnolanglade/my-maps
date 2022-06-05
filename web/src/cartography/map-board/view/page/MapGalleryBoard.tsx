import React, {useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {useIntl} from "react-intl";
import {Box, Button, ButtonGroup,} from '@mui/material';
import {AddAPhoto, ArrowBackIos} from '@mui/icons-material';
import {MapGallery} from "../../domain/map-gallery/map-gallery";
import * as usecase from "../../services/map-gallery";
import MapListDrawer from "../component/map/MapListDrawer";
import DropzoneDialog from "../component/map-gallery/DropzoneDialog";
import AssetGallery from "../component/map-gallery/AssetGallery";
import {PageLayout} from "../../../common";

export const useMapGalleryBoard = (mapId: string, defaultIsAssetsDialogOpened: boolean = false) => {
    const [isAssetsDialogOpened, setIsAssetsDialogOpened] = useState<boolean>(defaultIsAssetsDialogOpened);
    const [mapGallery, setMapGallery] = useState<MapGallery>();

    const getMapGallery = async (): Promise<void> => {
        setMapGallery(await usecase.getMapGallery(mapId));
    };

    const closeAddAssetsDialog = async (): Promise<void> => {
        setMapGallery(await usecase.getMapGallery(mapId));
        setIsAssetsDialogOpened(false);
    };

    const openAddAssetsDialog = (): void => {
        setIsAssetsDialogOpened(true);
    };

    return {
        mapGallery,
        isAssetsDialogOpened,
        getMapGallery,
        closeAddAssetsDialog,
        openAddAssetsDialog,
    }
}

const MapGalleryBoard: React.FC = () => {
    const { formatMessage } = useIntl();
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>();
    const [mapGallery, setMapGallery] = useState<MapGallery>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [addAssetsDialogState, setAddAssetsDialogState] = useState<boolean>(false);

    useEffect(() => {
        (async (): Promise<void> => {
            const mapGallery = await usecase.getMapGallery(mapId);
            setMapGallery(mapGallery);
        })();
    }, [mapId]);

    const closeAddAssetsDialog = async (): Promise<void> => {
        const mapGallery = await usecase.getMapGallery(mapId);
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

    return <>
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
                        startIcon={<ArrowBackIos />}
                        color="inherit"
                        onClick={() => { history.push(`/maps/${mapId}`) }}>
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
                getUploadParams={() => usecase.sendAssetsToMapGalleryConfig(mapId)}
            />
            
            <AssetGallery mapGallery={mapGallery} />
        </PageLayout>
    </>;
}

export default MapGalleryBoard;

