import React from "react";
import {Box, styled} from "@material-ui/core";
import {Add, Edit, FilterList, Photo} from "@material-ui/icons";
import {IconButton} from "../../common";

export const MapActionsContainer = styled(Box)(({ theme }) => ({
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

export const CreateMapAction: React.FC<{onClick: () => void}> = ({onClick}) => (
    <IconButton
        title="cartography.createMap"
        placement="right"
        id="create-map"
        onClick={onClick}
    >
        <Add/>
    </IconButton>
);

export const EditMapAction: React.FC<{onClick: () => void}> = ({onClick}) => (
    <IconButton
        title="cartography.editMap"
        placement="right"
        id="edit-map"
        onClick={onClick}
    >
        <Edit/>
    </IconButton>
);

export const OpenMapGalleryAction: React.FC<{onClick: () => void}> = ({onClick}) => (
    <IconButton
        title="cartography.editMap"
        placement="right"
        id="map-gallery"
        onClick={onClick}
    >
        <Photo/>
    </IconButton>
);

export const FilterMarkerAction: React.FC<{onClick: () => void}> = ({onClick}) => (
    <IconButton
        title="cartography.filterMarker"
        placement="right"
        id="filter-marker   "
        onClick={onClick}
    >
        <FilterList/>
    </IconButton>
);
