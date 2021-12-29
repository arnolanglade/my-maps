import React, {useCallback, useRef, useState} from "react";
import {MapGallery} from "./domain/map-gallery";
import {useIntl} from "react-intl";
import ReactImageGallery from "react-image-gallery";
import {Alert} from "@material-ui/lab";
import {Box} from "@material-ui/core";
import ThumbnailGallery from "react-photo-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const AssetGallery: React.FC<{
    mapGallery: MapGallery | undefined
}> = ({
    mapGallery
}) => {
    const {formatMessage} = useIntl();
    const [currentImage, setCurrentImage] = useState<number>(0);
    const [viewerIsOpen, setViewerIsOpen] = useState('none');
    const galleryRef = useRef<ReactImageGallery | null>(null);

    const openLightbox = useCallback((event, {index}) => {
        setCurrentImage(index);
        setViewerIsOpen('block');
        galleryRef?.current?.fullScreen();
    }, []);

    const closeLightbox = () => {
        setCurrentImage(0);
        setViewerIsOpen('none');
    };

    if (undefined === mapGallery) {
        return null;
    }

    if (!mapGallery.hasAssets()) {
        return (
            <Alert severity="info">{formatMessage({id: 'cartography.assetsGalleryEmpty'})}</Alert>
        )
    }

    return (
        <>
            <Box style={{display: viewerIsOpen}}>
                <ReactImageGallery
                    ref={galleryRef}
                    onScreenChange={(fullScreen: boolean) => {
                        if (!fullScreen) {
                            closeLightbox()
                        }
                    }}
                    startIndex={currentImage}
                    items={mapGallery.previews()}
                />
            </Box>

            <ThumbnailGallery
                photos={mapGallery.thumbnails()}
                onClick={openLightbox}
            />
        </>
    )
};

export default AssetGallery;