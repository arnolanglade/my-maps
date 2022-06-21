import React, {useEffect, useState} from 'react';
import {useNavigate, useParams} from 'react-router-dom';
import {FormattedMessage} from "react-intl";
import {Box, Button, ButtonGroup} from '@mui/material';
import {AddAPhoto, ArrowBackIos, Refresh} from '@mui/icons-material';
import {MapGallery} from "../../domain/map-gallery/map-gallery";
import * as usecase from "../../services/map-gallery";
import MapListDrawer, {useMapListDrawer} from "../component/map/MapListDrawer";
import DropzoneDialog from "../component/map-gallery/DropzoneDialog";
import AssetGallery from "../component/map-gallery/AssetGallery";
import {PageLayout} from "../../../common";
import {IUploadParams} from "react-dropzone-uploader";

export const useMapGalleryBoard = (mapId: string, defaultIsAssetsDialogOpened: boolean = false) => {
    const navigate = useNavigate();
    const [isAssetsDialogOpened, setIsAssetsDialogOpened] = useState<boolean>(defaultIsAssetsDialogOpened);
    const [mapGallery, setMapGallery] = useState<MapGallery>();

    const getMapGallery = async () => {
        setMapGallery(await usecase.getMapGallery(mapId));
    };

    const closeAddAssetsDialog = async () => {
        setMapGallery(await usecase.getMapGallery(mapId));
        setIsAssetsDialogOpened(false);
    };

    const openAddAssetsDialog = (): void => {
        setIsAssetsDialogOpened(true);
    };

    const getAssetDropzoneConfig = (): IUploadParams => {
        return {url: `/api/maps/${mapId}/gallery`}
    };

    const goBackToMapBoard = (): void => {
        navigate(`/maps/${mapId}`)
    };

    return {
        mapGallery,
        isAssetsDialogOpened,
        getMapGallery,
        closeAddAssetsDialog,
        openAddAssetsDialog,
        getAssetDropzoneConfig,
        goBackToMapBoard,
    }
}

const MapGalleryBoard: React.FC = () => {
    const { mapId } = useParams<{ mapId: string }>();
    const {
        mapGallery,
        isAssetsDialogOpened,
        getMapGallery,
        closeAddAssetsDialog,
        openAddAssetsDialog,
        getAssetDropzoneConfig,
        goBackToMapBoard,
    } = useMapGalleryBoard(mapId);

    const {
        maps,
        isMapListDrawerOpened,
        getCartographerMaps,
        toggleMapListDrawer,
    } = useMapListDrawer()

    useEffect(() => {
        getMapGallery();
        getCartographerMaps();
    }, []);

    return (
        <PageLayout
            title={mapGallery?.mapName}
            onOpenMenu={toggleMapListDrawer}
        >
            <MapListDrawer
                maps={maps}
                isDrawerOpened={isMapListDrawerOpened}
                onDrawerClose={toggleMapListDrawer}
            />

            <Box textAlign="right" margin="20px 5px">
                <ButtonGroup>
                    <Button
                        variant="contained"
                        startIcon={<ArrowBackIos />}
                        color="inherit"
                        onClick={goBackToMapBoard}>
                        <FormattedMessage id="cartography.backToTheMap" />
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Refresh />}
                        color="info"
                        onClick={getMapGallery}>
                        <FormattedMessage id="cartography.refreshGallery" />
                    </Button>
                    <Button
                        variant="contained"
                        color="primary"
                        startIcon={<AddAPhoto />}
                        onClick={openAddAssetsDialog}
                    >
                        <FormattedMessage id="cartography.addAssets" />
                    </Button>
                </ButtonGroup>
            </Box>

            <DropzoneDialog
                open={isAssetsDialogOpened}
                closeAddAssetsDialog={closeAddAssetsDialog}
                getUploadParams={getAssetDropzoneConfig}
            />

            {mapGallery &&
                <Box maxHeight="calc(100% - 78px)" overflow="auto">
                    <AssetGallery mapGallery={mapGallery} />
                </Box>
            }
        </PageLayout>
    );
}

export default MapGalleryBoard;

