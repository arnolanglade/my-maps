import React, {MouseEvent, useCallback, useEffect, useState} from "react";
import {Box, styled} from "@mui/material";
import {MapGallery} from "../../../domain/map-gallery/map-gallery";
import {FormattedMessage} from "react-intl";
import { Alert } from '@mui/material';
import ThumbnailGallery from "react-photo-gallery";
import Lightbox from "react-image-lightbox";
import 'react-image-lightbox/style.css';

const CheckedCheckmarkSvg = styled((props) => (
    <svg {...props}>
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
    </svg>
))(() => ({
    fill: "#06befa",
    width: 22,
    height: 22,
    margin: '-1px',
}));

const Checkmark: React.FC<{selected: boolean, onClick: () => void}> = ({ selected, onClick }) => (
    <Box
        sx={{
            left: 4,
            top: 4,
            position: "absolute",
            zIndex: 1,
            border: !selected ? "2px solid #FFF" : "none",
            borderRadius: "50%",
            backgroundColor: !selected ? "none" : "#FFF",
            width: 22,
            height: 22
        }}
        onClick={onClick}
    >
        {selected && <CheckedCheckmarkSvg />}
    </Box>
);

type Asset = { title: string, width: number, height: number };

const AssetThumbnail: React.FC<{
    asset: Asset,
    selected: boolean,
    onAssetSelect: () => void,
    onAssetUnselect: () => void,
}> = ({
   asset,
   selected,
   onAssetSelect,
   onAssetUnselect,
}) => {
    const [isSelected, setIsSelected] = useState<boolean>(selected);

    let transform = ''
    if (isSelected) {
        //calculate x,y scale
        const sx = (100 - (30 / asset.width) * 100) / 100;
        const sy = (100 - (30 / asset.height) * 100) / 100;
        transform = `translateZ(0px) scale3d(${sx}, ${sy}, 1)`;
    }

    const toggleAssetSelection = () => {
        setIsSelected(!isSelected);
        isSelected ? onAssetUnselect() : onAssetSelect();
    };

    return (
        <Box sx={{
            backgroundColor: "#eee",
            cursor: "pointer",
            overflow: "hidden",
            position: "relative",
            margin: '2px',
            height: asset.height,
            width: asset.width
        }}>
            <Checkmark selected={isSelected} onClick={toggleAssetSelection} />
            <img
                alt={asset.title}
                style={{
                    transition: "transform .135s cubic-bezier(0.0,0.0,0.2,1),opacity linear .15s",
                    transform
                }}
                {...asset}
                onClick={toggleAssetSelection}
            />
        </Box>
    );
};

const PreviewLightbox: React.FC<{
    mapGallery: MapGallery,
    open: boolean,
    selectedAssetIndex: number,
    onSelectedAssetChange: (assetIndex: number) => void,
    onClose: () => void,
}> = ({
    mapGallery,
    open,
    selectedAssetIndex,
    onSelectedAssetChange,
    onClose,
}) => {
    if (!open) {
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

export const ThumbnailGrid: React.FC<{
    mapGallery: MapGallery,
    enableAssetSelection: boolean,
    selectedAssets?: string[],
    onAssetClick?: (assetId: number) => void,
    onAssetSelect?: (assetId: string) => void,
    onAssetUnselect?: (assetId: string) => void,
}> = ({
    mapGallery,
    enableAssetSelection,
    selectedAssets,
    onAssetClick,
    onAssetSelect,
    onAssetUnselect,
}) => {
    const renderSelectableAsset = useCallback(
        ({ key, photo }) => (
            <AssetThumbnail
                selected={selectedAssets?.includes(key)||false}
                key={key}
                asset={photo}
                onAssetSelect={() => enableAssetSelection && onAssetSelect && onAssetSelect(key)}
                onAssetUnselect={() => enableAssetSelection && onAssetUnselect && onAssetUnselect(key)}
            />
        ),
        [enableAssetSelection, onAssetUnselect, onAssetSelect, selectedAssets]
    );

    if (!mapGallery.hasAssets()) {
        return (
            <Alert severity="info">
                <FormattedMessage id="cartography.assetsGalleryEmpty" />
            </Alert>
        )
    }

    return (
        <ThumbnailGallery
            photos={mapGallery.thumbnails()}
            onClick={
                (event: MouseEvent<Element>, {index}: {index: number}) => !enableAssetSelection && onAssetClick && onAssetClick(index)
            }
            renderImage={enableAssetSelection ? renderSelectableAsset : undefined}
        />
    );
};

export const useAssetGallery = ({defaultIsAssetLightboxOpened = false, defaultAssetIndex = 0} = {}) => {
    const [isAssetLightboxOpened, setIsAssetLightboxOpened] = useState(defaultIsAssetLightboxOpened);
    const [assetIndex, setAssetIndex] = useState<number>(defaultAssetIndex);

    const openAssetLightbox = (assetIndex: number) => {
        setIsAssetLightboxOpened(true);
        setAssetIndex(assetIndex);
    }

    const closeAssetLightbox = () => {
        setIsAssetLightboxOpened(false);
        setAssetIndex(0);
    }

    const moveNextAssetIndex = () => {
        setAssetIndex(assetIndex + 1);
    }

    const movePreviousAssetIndex = () => {
        setAssetIndex(assetIndex - 1);
    }

    return {
        isAssetLightboxOpened,
        assetIndex,
        openAssetLightbox,
        closeAssetLightbox,
        moveNextAssetIndex,
        movePreviousAssetIndex
    }
}

const AssetGallery: React.FC<{
    mapGallery: MapGallery
}> = ({
    mapGallery
}) => {
    const [selectedAssetIndex, setSelectedAssetIndex] = useState<number>(0);
    const [isPreviewLightboxOpened, setIsPreviewLightboxOpened] = useState(false);

    const openPreviewLightbox = useCallback((index: number) => {
        setSelectedAssetIndex(index as number);
        setIsPreviewLightboxOpened(true);
    }, []);

    const closePreviewLightbox = () => {
        setSelectedAssetIndex(0);
        setIsPreviewLightboxOpened(false);
    };

    return (
        <>
            <PreviewLightbox
                mapGallery={mapGallery}
                selectedAssetIndex={selectedAssetIndex}
                onSelectedAssetChange={(assetIndex) => setSelectedAssetIndex(assetIndex)}
                onClose={closePreviewLightbox}
                open={isPreviewLightboxOpened}
            />

            <ThumbnailGrid
                mapGallery={mapGallery}
                enableAssetSelection={false}
                onAssetClick={openPreviewLightbox}
            />
        </>
    )
};

export default AssetGallery;
