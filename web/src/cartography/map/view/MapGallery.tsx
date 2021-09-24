import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useIntl } from "react-intl";
import { MapListDrawer} from "./layout";
import PageLayout from "../../PageLayout";
import {
    Box,
    Button,
    ButtonGroup,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
} from '@material-ui/core';
import { AddAPhoto, Close } from '@material-ui/icons';
import { Alert } from '@material-ui/lab';
import Dropzone from 'react-dropzone-uploader';
import ReactImageGallery from 'react-image-gallery';
import Gallery from 'react-photo-gallery';
import { Map, Thumbnail } from "../domain";
import { getMap, getMapGallery, sendMediaToMapGalleryConfig } from '../use-case';
import 'react-dropzone-uploader/dist/styles.css';
import "react-image-gallery/styles/css/image-gallery.css";

const MapGallery: React.FC = () => {
    const { formatMessage } = useIntl();
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [mapGallery, setMapGallery] = useState<Thumbnail[]>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [addMediaDialogState, setAddMediaDialogState] = useState<boolean>(false);
    const [currentImage, setCurrentImage] = useState(0);
    const [viewerIsOpen, setViewerIsOpen] = useState('none');
    const galleryRef = useRef<ReactImageGallery | null>(null);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);

            const mapGallery = await getMapGallery(mapId);
            setMapGallery(mapGallery);
        }

        getAndSetMap();
    }, [mapId]);

    const openLightbox = useCallback((event, { index }) => {
        setCurrentImage(index);
        setViewerIsOpen('block');
        galleryRef?.current?.fullScreen();
    }, []);

    const closeLightbox = () => {
        setCurrentImage(0);
        setViewerIsOpen('none');
    };

    const closeAddMediaDialog = async () => {
        const mapGallery = await getMapGallery(mapId);
        setMapGallery(mapGallery);
        setAddMediaDialogState(false);
    };

    const openAddMediaDialog = () => {
        setAddMediaDialogState(true);
    };

    const closeMapListDrawer = () => {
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
                            color="primary"
                            startIcon={<AddAPhoto />}
                            onClick={openAddMediaDialog}
                        >
                            {formatMessage({id: 'cartography.addMedia'})}
                        </Button>
                        <Button
                            variant="contained"
                            color="default"
                            startIcon={<Close />}
                            onClick={() => { history.push(`/maps/${map?.mapId()}`) }}
                        >
                            {formatMessage({id: 'cartography.backToTheMap'})}
                        </Button>
                    </ButtonGroup>
                </Box>

                <Dialog
                    open={addMediaDialogState}
                    fullWidth={true}
                    maxWidth="lg"
                    onBackdropClick={() => setAddMediaDialogState(false)}
                    aria-labelledby="form-dialog-title"
                    onClose={closeAddMediaDialog}
                >
                    <DialogTitle id="form-dialog-title">
                        {formatMessage({id: 'cartography.addMediaToGallery'})}
                    </DialogTitle>
                    <DialogContent>
                        <Dropzone
                            inputContent={formatMessage({id: 'cartography.dropzoneInput'})}
                            getUploadParams={() => sendMediaToMapGalleryConfig(map)}
                            accept="image/*"
                            styles={{ dropzone: { minHeight: 350, overflow: 'auto' } }}
                        />
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={closeAddMediaDialog} color="primary">
                            {formatMessage({id: 'close'})}
                        </Button>
                    </DialogActions>
                </Dialog>
                
                {
                    mapGallery &&
                    <>
                        {
                            mapGallery.length === 0 && 
                            <Alert severity="info">{formatMessage({id: 'cartography.mediaGalleryEmpty'})}</Alert>
                        }
                        <Box style={{ display: viewerIsOpen }}>
                            <ReactImageGallery
                                ref={galleryRef}
                                onScreenChange={(fullScreen: boolean) => {
                                    if (!fullScreen) {
                                        closeLightbox()
                                    }
                                }}
                                startIndex={currentImage}
                                items={mapGallery?.map((thumbnail: Thumbnail) => thumbnail.toImageGalleryItem())}
                            />
                        </Box>

                        <Gallery
                            photos={mapGallery?.map((thumbnail: Thumbnail) => thumbnail.toPhotoProps())}
                            onClick={openLightbox}
                        />
                    </>
                }
            </PageLayout>
        </>
    );
}

export default MapGallery;

