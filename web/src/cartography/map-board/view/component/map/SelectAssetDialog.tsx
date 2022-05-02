import React, {useContext, useEffect, useState} from "react";
import {FormattedMessage} from "react-intl";
import {
    Button, DialogActions, DialogContent, DialogTitle,
} from "@material-ui/core";
import {AddAPhoto} from '@material-ui/icons';
import {MobileDialog} from "../../../../common";
import {ThumbnailGrid} from "../map-gallery/AssetGallery";
import {getMapGallery} from "../../../services/map-gallery";
import {MapGallery} from "../../../domain/map-gallery/map-gallery";
import {Marker} from "../../../domain/map/marker";
import {InteractiveMapContext} from "./InteractiveMap";

export const SelectAssetDialog: React.FC<{
    mapId: string,
    markerGallery: string[],
    onSubmit: (selectedAssets: string[]) => void,
    onClose: () => void,
}> = ({
    mapId,
    markerGallery,
    onSubmit,
    onClose,
}) => {
    const [mapGallery, setMapGallery] = useState<MapGallery>();
    const [selectedAssets, setSelectedAssets] = useState<string[]>(markerGallery);

    useEffect(() => {
        (async (): Promise<void> => {
            const gallery = await getMapGallery(mapId);
            setMapGallery(gallery);
        })();
    }, [mapId]);

    const submitForm = async () => {
        onSubmit(selectedAssets);
        onClose();
    }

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
            </DialogContent>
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
    const context = useContext(InteractiveMapContext);
    const [isDialogOpened, setIsDialogOpened] = useState<boolean>(false);

    const openDialog = () => setIsDialogOpened(true);
    const closeDialog = () => setIsDialogOpened(false);

    return (
        <>
            {isDialogOpened &&
                <SelectAssetDialog
                    mapId={mapId}
                    markerGallery={marker.markerGalleryAssetId()}
                    onSubmit={(selectedAssets: string[]) => context.addAssetToMaker(selectedAssets)}
                    onClose={closeDialog}
                />
            }
            <Button
                color="primary"
                variant="contained"
                onClick={openDialog}
                startIcon={<AddAPhoto />}
            >
                <FormattedMessage id="cartography.addAssets" />
            </Button>
        </>
    );
};
