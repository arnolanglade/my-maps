import React from "react";
import {
    Box,
    styled,
} from "@material-ui/core";
import {Add, Edit, Photo} from "@material-ui/icons";
import {IconButton} from "../../../component";

const MapActionsContainer = styled(Box)(({ theme }) => ({
    position: 'absolute',
    zIndex: 1000,
    width: 52,
    [theme.breakpoints.down('sm')]: {
        top: 60,
        right: 0,
    },
    [theme.breakpoints.up('sm')]: {
        top: 10,
        right: 10,
    },
}));

const MapActions: React.FC<{
    hideAllActions: boolean,
    hideUpdateActions: boolean,
    onCreateMapClick: () => void,
    onEditMapClick: () => void,
    onOpenMapGalleryClick: () => void,
}> = ({
    hideAllActions,
    hideUpdateActions,
    onCreateMapClick,
    onEditMapClick,
    onOpenMapGalleryClick,
}) => {

    if (hideAllActions) {
        return null;
    }

    return (
        <MapActionsContainer>
            <IconButton
                title="cartography.createMap"
                placement="right"
                id="create-map"
                onClick={onCreateMapClick}
            >
                <Add/>
            </IconButton>

            {
                !hideUpdateActions &&
                <>
                    <IconButton
                        title="cartography.editMap"
                        placement="right"
                        id="edit-map"
                        onClick={onEditMapClick}
                    >
                        <Edit/>
                    </IconButton>
                    <IconButton
                        title="cartography.editMap"
                        placement="right"
                        id="map-gallery"
                        onClick={onOpenMapGalleryClick}
                    >
                        <Photo/>
                    </IconButton>
                </>

            }
        </MapActionsContainer>
    );
};

export default MapActions;
