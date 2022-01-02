import React, {MouseEvent, useCallback, useEffect, useState} from "react";
import {MapGallery} from "./domain/map-gallery";
import {useIntl} from "react-intl";
import {Alert} from "@material-ui/lab";
import ThumbnailGallery from "react-photo-gallery";
import Lightbox from "react-image-lightbox";
import 'react-image-lightbox/style.css';
import {styled} from "@material-ui/core";

const CheckmarkContainer = styled(({selected, ...props}) => {
    if (selected) {
        return <div {...props} />
    }

    return <div {...props} style={{border: "2px solid #FFF", borderRadius: "50%", width: 22, height: 22}}/>;
})(() => ({
    left: 4,
    top: 4,
    position: "absolute",
    zIndex: 1,
}));

const CheckmarkCheckedBackground = styled(({selected, ...props}) => (
    selected && <svg {...props}>
        <circle cx="12.5" cy="12.2" r="8.292" />
    </svg>
))(() => ({
    position: "absolute",
    fill: "white",
}));

const CheckmarkChecked = styled(({selected, ...props}) => (
    selected && <svg {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
))(() => ({
    position: "absolute",
    fill: "#06befa",
}));

const Checkmark: React.FC<{selected: boolean}> = ({ selected }) => (
    <CheckmarkContainer selected={selected}>
        <CheckmarkCheckedBackground selected={selected} />
        <CheckmarkChecked selected={selected} />
    </CheckmarkContainer>
);

const AssetContainer = styled('div')(({theme}) => ({
    backgroundColor: "#eee",
    cursor: "pointer",
    overflow: "hidden",
    position: "relative",
    margin: 2
}));

const SelectedAsset: React.FC<{
    photo: { title:string, width: number, height: number },
    selected: boolean,
}> = ({
   photo,
   selected
}) => {
    const [isSelected, setIsSelected] = useState<boolean>(selected);

    let transform = ''
    if (isSelected) {
        //calculate x,y scale
        const sx = (100 - (30 / photo.width) * 100) / 100;
        const sy = (100 - (30 / photo.height) * 100) / 100;
        transform = `translateZ(0px) scale3d(${sx}, ${sy}, 1)`;
    }

    const toggleImageSelection = (event: MouseEvent<HTMLImageElement>) => {
        setIsSelected(!isSelected);
    };

    useEffect(() => {
        setIsSelected(selected);
    }, [selected]);

    return (
        <AssetContainer style={{height: photo.height, width: photo.width}}>
            <Checkmark selected={isSelected} />
            <img
                alt={photo.title}
                style={{
                    transition: "transform .135s cubic-bezier(0.0,0.0,0.2,1),opacity linear .15s",
                    transform
                }}
                {...photo}
                onClick={toggleImageSelection}
            />
        </AssetContainer>
    );
};

const PreviewLightbox: React.FC<{
    mapGallery: MapGallery,
    viewerIsOpen: boolean,
    selectedAssetIndex: number,
    onSelectedAssetChange: (assetIndex: number) => void,
    onClose: () => void,
}> = ({
    mapGallery,
    viewerIsOpen,
    selectedAssetIndex,
    onSelectedAssetChange,
    onClose,
}) => {
    if (!viewerIsOpen) {
        return null;
    }

    return (
        <Lightbox
            mainSrc={mapGallery.previews(selectedAssetIndex)}
            nextSrc={mapGallery.previews(selectedAssetIndex + 1)}
            prevSrc={mapGallery.previews(selectedAssetIndex - 1)}
            onCloseRequest={onClose}
            reactModalStyle={{overlay: {zIndex: 3000}}}
            onMovePrevRequest={() => onSelectedAssetChange(selectedAssetIndex - 1)}
            onMoveNextRequest={() =>  onSelectedAssetChange(selectedAssetIndex + 1)}
        />
    );
};

const AssetGallery: React.FC<{
    enableImageSelection: boolean,
    mapGallery: MapGallery | undefined
}> = ({
    enableImageSelection,
    mapGallery
}) => {
    const {formatMessage} = useIntl();
    const [currentImage, setCurrentImage] = useState<number>(0);
    const [viewerIsOpen, setViewerIsOpen] = useState(false);

    const imageRenderer = useCallback(
        ({ key, photo }) => (
            <SelectedAsset
                selected={false}
                key={key}
                photo={photo}
            />
        ),
        []
    );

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
            <PreviewLightbox
                mapGallery={mapGallery}
                selectedAssetIndex={currentImage}
                onSelectedAssetChange={(assetIndex) => setCurrentImage(assetIndex)}
                onClose={closeLightbox}
                viewerIsOpen={viewerIsOpen}
            />

            <ThumbnailGallery
                photos={mapGallery.thumbnails()}
                onClick={openLightbox}
                renderImage={enableImageSelection ? imageRenderer : undefined}
            />
        </>
    )
};

export default AssetGallery;