import React, {useState, useEffect, useCallback, useRef, useContext} from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useIntl } from "react-intl";
import PageLayout from "../../../common/PageLayout";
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
import Dropzone, { IUploadParams } from 'react-dropzone-uploader';
import ReactImageGallery from 'react-image-gallery';
import Gallery from 'react-photo-gallery';
import { Map} from "../../map/domain/map";
import { getMap } from '../../map/use-cases/map';
import 'react-dropzone-uploader/dist/styles.css';
import "react-image-gallery/styles/css/image-gallery.css";
import {Thumbnail} from "../domain";
import {AuthContext} from "../../../../application/auth";
import {getMapGallery, sendMediaToMapGalleryConfig} from "../use-cases";
import MapListDrawer from "../../map/view/map-list/MapListDrawer";

export const MediaGallery: React.FC<{
    media: Thumbnail[]|undefined
}> = ({
    media
}) => {
    const { formatMessage } = useIntl();
    const [currentImage, setCurrentImage] = useState<number>(0);
    const [viewerIsOpen, setViewerIsOpen] = useState('none');
    const galleryRef = useRef<ReactImageGallery | null>(null);

    const openLightbox = useCallback((event, { index }) => {
        setCurrentImage(index);
        setViewerIsOpen('block');
        galleryRef?.current?.fullScreen();
    }, []);

    const closeLightbox = () => {
        setCurrentImage(0);
        setViewerIsOpen('none');
    };

    if (undefined === media) {
        return null;
    }

    if (media.length === 0) {
        return (
            <Alert severity="info">{formatMessage({id: 'cartography.mediaGalleryEmpty'})}</Alert>
        )
    }

    return (
        <>
            <Box style={{ display: viewerIsOpen }}>
                <ReactImageGallery
                    ref={galleryRef}
                    onScreenChange={(fullScreen: boolean) => {
                        if (!fullScreen) {
                            closeLightbox()
                        }
                    }}
                    startIndex={currentImage}
                    items={media.map((thumbnail: Thumbnail) => thumbnail.toImageGalleryItem())}
                />
            </Box>

            <Gallery
                photos={media.map((thumbnail: Thumbnail) => thumbnail.toPhotoProps())}
                onClick={openLightbox}
            />
        </>
    )
};

const DropzoneDialog: React.FC<{
    open: boolean,
    closeAddMediaDialog: () => void
    getUploadParams: () => IUploadParams
}> = ({
    open,
    closeAddMediaDialog,
    getUploadParams,
}) => {
    const { formatMessage } = useIntl();

    return (
        <Dialog
            open={open}
            fullWidth={true}
            maxWidth="lg"
            onClose={closeAddMediaDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">
                {formatMessage({id: 'cartography.addMediaToGallery'})}
            </DialogTitle>
            <DialogContent>
                <Dropzone
                    inputContent={formatMessage({id: 'cartography.dropzoneInput'})}
                    getUploadParams={getUploadParams}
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
    )
};

const MapGallery: React.FC = () => {
    const { formatMessage } = useIntl();
    const authContext = useContext(AuthContext);
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [media, setMedia] = useState<Thumbnail[]>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [addMediaDialogState, setAddMediaDialogState] = useState<boolean>(false);

    useEffect(() => {
        if (!authContext.isPremiumCartographer()) {
            history.push('/maps')
            return;
        }

        if (!mapId) return;
        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);

            const mapGallery = await getMapGallery(mapId);
            setMedia(mapGallery);
        }

        getAndSetMap();
    }, [mapId, authContext, history]);

    const closeAddMediaDialog = async (): Promise<void> => {
        const mapGallery = await getMapGallery(mapId);
        setMedia(mapGallery);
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
                
                <MediaGallery media={media} />
            </PageLayout>
        </>
    );
}

export default MapGallery;

