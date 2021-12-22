import React, {useCallback, useRef, useState} from "react";
import {GalleryItem} from "./domain/map-gallery";
import {useIntl} from "react-intl";
import ReactImageGallery from "react-image-gallery";
import {Alert} from "@material-ui/lab";
import {Box} from "@material-ui/core";
import Gallery from "react-photo-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const MediaGallery: React.FC<{
    media: GalleryItem[] | undefined
}> = ({
          media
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
            <Box style={{display: viewerIsOpen}}>
                <ReactImageGallery
                    ref={galleryRef}
                    onScreenChange={(fullScreen: boolean) => {
                        if (!fullScreen) {
                            closeLightbox()
                        }
                    }}
                    startIndex={currentImage}
                    items={media.map((thumbnail: GalleryItem) => thumbnail.toSideShowItem())}
                />
            </Box>

            <Gallery
                photos={media.map((thumbnail: GalleryItem) => thumbnail.toThumbnailGalleryItem())}
                onClick={openLightbox}
            />
        </>
    )
};

export default MediaGallery;