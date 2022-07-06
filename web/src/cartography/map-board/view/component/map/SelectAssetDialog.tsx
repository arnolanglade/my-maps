import React, {useEffect, useState} from "react";
import {FormattedMessage} from "react-intl";
import {
    Button, DialogActions, DialogContent, DialogTitle,
} from "@mui/material";
import {MobileDialog} from "../../../../common";
import {ThumbnailGrid} from "../map-gallery/AssetGallery";
import {getMapGallery} from "../../../services/map-gallery";
import {MapGallery} from "../../../domain/map-gallery/map-gallery";

export const useSelectAsset = ({selectedAssetIds}: {selectedAssetIds: string[]}) => {
    const [assetIds, setAssetIds] = useState<string[]>(selectedAssetIds);

    const addAssetIds = (assetId: string) => {
        setAssetIds([...assetIds, assetId]);
    }

    const removeAssetIds = (assetId: string) => {
        setAssetIds(assetIds.filter((id: string) => id !== assetId));
    }

    return {
        assetIds,
        addAssetIds,
        removeAssetIds,
    }
}

export const SelectAssetDialog: React.FC<{
    mapId: string,
    selectedAssetIds: string[],
    onSubmit: (selectedAssets: string[]) => void,
    onClose: () => void,
}> = ({
    mapId,
    selectedAssetIds,
    onSubmit,
    onClose,
}) => {
    const {
        assetIds,
        addAssetIds,
        removeAssetIds,
    } = useSelectAsset({selectedAssetIds})
    const [mapGallery, setMapGallery] = useState<MapGallery>();

    useEffect(() => {
        (async (): Promise<void> => {
            const gallery = await getMapGallery(mapId);
            setMapGallery(gallery);
        })();
    }, [mapId]);

    if (!mapGallery) {
        return null;
    }

    return (
        <MobileDialog
            open={true}
            fullWidth={true}
            maxWidth="lg"
            scroll="paper"
            onClose={onClose}
        >
            <DialogTitle>
                <FormattedMessage id="cartography.addAssetToMarker"/>
            </DialogTitle>
            <DialogContent dividers={true}>
                <ThumbnailGrid
                    assetCollection={mapGallery.assets}
                    enableAssetSelection={true}
                    selectedAssets={assetIds}
                    onAssetSelect={addAssetIds}
                    onAssetUnselect={removeAssetIds}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">
                    <FormattedMessage id="cancel"/>
                </Button>
                <Button onClick={() => onSubmit(assetIds)} color="primary">
                    <FormattedMessage id="validate"/>
                </Button>
            </DialogActions>
        </MobileDialog>
    );
};
