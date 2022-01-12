import React, {useEffect, useState} from "react";
import {FormattedMessage, useIntl} from "react-intl";
import {
    Button, DialogActions, DialogTitle,
} from "@material-ui/core";
import {AddAPhoto} from '@material-ui/icons';
import {MobileDialog} from "../../common";
import {ThumbnailGrid} from "../map-gallery/AssetGallery";
import {getMapGallery} from "../map-gallery/use-cases/map-gallery";
import {MapGallery} from "../map-gallery/domain/map-gallery";
import {toast} from "react-toastify";
import {associateAssetsToMarker} from "./use-cases/map";
import {Marker} from "./domain/marker";

export const SelectAssetDialog: React.FC<{
    mapId: string,
    markerId: string,
    markerGallery: string[],
    onClose: () => void,
}> = ({
    mapId,
    markerId,
    markerGallery,
    onClose,
}) => {
    const {formatMessage} = useIntl();
    const [mapGallery, setMapGallery] = useState<MapGallery>();
    const [selectedAssets, setSelectedAssets] = useState<string[]>(markerGallery);

    useEffect(() => {
        (async (): Promise<void> => {
            const gallery = await getMapGallery(mapId);
            setMapGallery(gallery);
        })();
    }, [mapId]);

    const submitForm = async () => {
        try {
            await associateAssetsToMarker(mapId, markerId, selectedAssets);
            toast.success(formatMessage({id: 'cartography.assetAssociatedToMarker'}));
        } catch (error) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    if (!mapGallery) {
        return null;
    }

    return (
        <MobileDialog
            open={true}
            fullWidth={true}
            onClose={onClose}
        >
            <DialogTitle>
                <FormattedMessage id="cartography.addAssetToMarker"/>
            </DialogTitle>
            <ThumbnailGrid
                mapGallery={mapGallery}
                enableAssetSelection={true}
                selectedAssets={selectedAssets}
                onAssetSelect={(assetId: string) => {
                    setSelectedAssets([...selectedAssets, assetId]);
                }}
                onAssetUnselect={(unselectAssetId: string) => {
                    setSelectedAssets(selectedAssets.filter((assetId: string) => assetId !== unselectAssetId));
                }}
            />
            <DialogActions>
                <Button onClick={onClose} color="primary">
                    <FormattedMessage id="cancel"/>
                </Button>
                <Button onClick={submitForm} color="primary">
                    <FormattedMessage id="validate"/>
                </Button>
            </DialogActions>
        </MobileDialog>
    );
};

export const OpenSelectAssetDialogButton: React.FC<{
    mapId: string,
    marker: Marker,
}> = ({
    mapId,
    marker,
}) => {
    const [isDialogOpened, setIsDialogOpened] = useState<boolean>(false);

    const openDialog = () => setIsDialogOpened(true);
    const closeDialog = () => setIsDialogOpened(false);

    return (
        <>
            {isDialogOpened &&
                <SelectAssetDialog
                    mapId={mapId}
                    markerId={marker.markerId()}
                    markerGallery={marker.markerGalleryAssetId()}
                    onClose={closeDialog}
                />
            }
            <Button
                color="primary"
                variant="contained"
                onClick={openDialog}
                startIcon={<AddAPhoto />}
            >
                <FormattedMessage id="cartography.addAsset" />
            </Button>
        </>
    );
};
