import React, {useEffect, useState} from "react";
import {FormattedMessage} from "react-intl";
import {
    Button, DialogActions, DialogContent, DialogTitle,
} from "@mui/material";
import {MobileDialog} from "../../../../common";
import AssetGallery from "../map-gallery/AssetGallery";
import * as usecase from "../../../services/map-gallery";
import {MapGallery} from "../../../domain/map-gallery/map-gallery";
import {AssetUploader} from "../map-gallery/AssetUploader";

/** @internal */
export const useSelectAsset = ({selectedAssetIds}: {selectedAssetIds: string[]}) => {
    const [assetIds, setAssetIds] = useState<string[]>(selectedAssetIds);
    const [mapGallery, setMapGallery] = useState<MapGallery>();

    const addAssetIds = (assetId: string) => setAssetIds([...assetIds, assetId]);

    const removeAssetIds = (assetId: string) => setAssetIds(assetIds.filter((id: string) => id !== assetId));

    const getMapGallery = async (mapId: string) => setMapGallery(await usecase.getMapGallery(mapId));

    return {
        mapGallery,
        assetIds,
        addAssetIds,
        removeAssetIds,
        getMapGallery,
    }
}

/** @container */
export const SelectAssetDialog: React.FC<{
    mapId: string,
    assetUploadUrl: string,
    selectedAssetIds: string[],
    onSubmit: (selectedAssets: string[]) => void,
    onClose: () => void,
}> = ({
    mapId,
    assetUploadUrl,
    selectedAssetIds,
    onSubmit,
    onClose,
}) => {
    const {
        assetIds,
        mapGallery,
        addAssetIds,
        removeAssetIds,
        getMapGallery,
    } = useSelectAsset({selectedAssetIds})

    useEffect(() => {
        (async () => await getMapGallery(mapId))();
    }, [mapId]);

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
                <AssetUploader apiUrl={assetUploadUrl} onUploadDone={async () => await getMapGallery(mapId)}/>
            {
                mapGallery &&
                <AssetGallery
                    assetCollection={mapGallery.assets}
                    enableAssetSelection={true}
                    selectedAssets={assetIds}
                    onAssetSelect={addAssetIds}
                    onAssetUnselect={removeAssetIds}
                />
            }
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
