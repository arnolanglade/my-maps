import React, {useCallback, useState} from "react";
import {MapGallery} from "./domain/map-gallery";
import {useIntl} from "react-intl";
import {Alert} from "@material-ui/lab";
import ThumbnailGallery from "react-photo-gallery";
import Lightbox from "react-image-lightbox";
import 'react-image-lightbox/style.css';

const AssetGallery: React.FC<{
    mapGallery: MapGallery | undefined
}> = ({
    mapGallery
}) => {
    const {formatMessage} = useIntl();
    const [currentImage, setCurrentImage] = useState<number>(0);
    const [viewerIsOpen, setViewerIsOpen] = useState(false);

    const openLightbox = useCallback((event, {index}) => {
        setCurrentImage(index);
        setViewerIsOpen(true);
    }, []);

    const closeLightbox = () => {
        setCurrentImage(0);
        setViewerIsOpen(false);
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
            {viewerIsOpen && (
                <Lightbox
                    mainSrc={mapGallery.previews(currentImage)}
                    nextSrc={mapGallery.previews(currentImage + 1)}
                    prevSrc={mapGallery.previews(currentImage - 1)}
                    onCloseRequest={() => closeLightbox()}
                    reactModalStyle={{overlay: {zIndex: 3000}}}
                    onMovePrevRequest={() =>
                        setCurrentImage(currentImage - 1)
                    }
                    onMoveNextRequest={() =>
                        setCurrentImage(currentImage + 1)
                    }
                />
            )}

            <ThumbnailGallery
                photos={mapGallery.thumbnails()}
                onClick={openLightbox}
            />
        </>
    )
};

export default AssetGallery;