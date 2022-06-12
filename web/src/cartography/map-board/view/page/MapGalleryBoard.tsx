import React, {useEffect, useState} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {FormattedMessage, useIntl} from "react-intl";
import {Box, Button, ButtonGroup, Container,} from '@mui/material';
import {AddAPhoto, ArrowBackIos} from '@mui/icons-material';
import {MapGallery} from "../../domain/map-gallery/map-gallery";
import * as usecase from "../../services/map-gallery";
import MapListDrawer, {useMapListDrawer} from "../component/map/MapListDrawer";
import DropzoneDialog from "../component/map-gallery/DropzoneDialog";
import AssetGallery from "../component/map-gallery/AssetGallery";
import {PageLayout} from "../../../common";

export const useMapGalleryBoard = (mapId: string, defaultIsAssetsDialogOpened: boolean = false) => {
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

    return {
        mapGallery,
        isAssetsDialogOpened,
        getMapGallery,
        closeAddAssetsDialog,
        openAddAssetsDialog,
    }
}

const MapGalleryBoard: React.FC = () => {
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>();
    const {
        mapGallery,
        isAssetsDialogOpened,
        getMapGallery,
        closeAddAssetsDialog,
        openAddAssetsDialog,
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

    return <>
        <PageLayout
            title={mapGallery?.mapName}
            onOpenMenu={toggleMapListDrawer}
        >
            <MapListDrawer
                maps={maps}
                isDrawerOpened={isMapListDrawerOpened}
                onDrawerClose={toggleMapListDrawer}
            />

            <Box sx={{textAlign: 'right', margin: '20px 5px'}}>
                <ButtonGroup>
                    <Button
                        variant="contained"
                        startIcon={<ArrowBackIos />}
                        color="inherit"
                        onClick={() => { history.push(`/maps/${mapId}`) }}>
                        <FormattedMessage id="cartography.backToTheMap" />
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
                getUploadParams={() => usecase.sendAssetsToMapGalleryConfig(mapId)}
            />

            {mapGallery &&
                <Box sx={{maxHeight:'100%',  overflow: 'auto' }}>
                    <AssetGallery mapGallery={mapGallery} />
                </Box>
            }
        </PageLayout>
    </>;
}

export default MapGalleryBoard;

