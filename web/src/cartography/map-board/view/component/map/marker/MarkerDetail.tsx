import React, {ReactNode, useContext} from "react";
import {Marker} from "../../../../domain/map/marker";
import {MarkerCategory} from "../../../../domain/marker-category/marker-category";
import {FormattedMessage, useIntl} from "react-intl";
import {toast} from "react-toastify";
import {Box, Button, Chip, Divider, List, ListItem, ListItemIcon, ListItemText, styled} from "@mui/material";
import {Delete, Description, Edit, Link, Public, Room, VpnLock} from "@mui/icons-material";
import {OpenSelectAssetDialogButton} from "../SelectAssetDialog";
import {MarkerIcon} from "../../../../../common";
import ThumbnailGallery from "react-photo-gallery";
import CopyToClipboard from "react-copy-to-clipboard";
import {MarkerTitle} from "./MarkerTitle";
import {InteractiveMapContext} from "../InteractiveMapContext";

const MarkerActionButton = styled(Button)(({theme}) => ({
    margin: theme.spacing(0.5, 0),
}));

const CopyTextToClipboard = styled(CopyToClipboard)(({theme}) => ({
    cursor: 'grab',
}));

const MarkerPropertyIcon = styled(ListItemIcon)(() => ({
    minWidth: 34,
}));

const MarkerAction = styled("div")(({theme}) => ({
    textAlign: 'center',
    padding: theme.spacing(1, 0),
}));

export const MarkerDetail: React.FC<{
    marker: Marker,
    markerCategories: MarkerCategory[],
    isPremiumActionsDisplayed: boolean
    onDeleteMarker?: () => void,
    onEnableEditionForm?: () => void,
}> = ({
    marker,
    markerCategories,
    isPremiumActionsDisplayed,
    onDeleteMarker,
    onEnableEditionForm,
}) => {
    const context = useContext(InteractiveMapContext);

    return (
        <span data-testid="marker-detail">
            <MarkerDetailHeader marker={marker} markerCategories={markerCategories} />
            <MarkerAction data-testid="marker-action">
                <MarkerActionButton
                    data-testid="delete-action"
                    color="primary"
                    variant="contained"
                    onClick={onDeleteMarker}
                    startIcon={<Delete/>}
                >
                    <FormattedMessage id="delete"/>
                </MarkerActionButton>
                {' '}
                <MarkerActionButton
                    data-testid="enable-edition-mode-action"
                    color="primary"
                    variant="contained"
                    onClick={onEnableEditionForm}
                    startIcon={<Edit/>}
                >
                    <FormattedMessage id="edit"/>
                </MarkerActionButton>
                {' '}
                {isPremiumActionsDisplayed &&
                    <OpenSelectAssetDialogButton
                        mapId={context.map.mapId()}
                        marker={marker}
                        addAssetToMaker={context.addAssetToMaker}
                    />
                }
            </MarkerAction>
            <Divider/>
            <MarkerProperties marker={marker} markerCategories={markerCategories}>
             {
                 context.map.accessibleThroughLink() &&
                 <ListItem disableGutters data-testid="marker-visibility">
                 {
                     marker.hideOnMapAccessibleThroughLink() ?
                         <Chip
                             icon={<VpnLock/>}
                             label={<FormattedMessage id="cartography.hiddenOnMapAccessibleThroughLink" />}
                             color="primary"
                             variant="outlined"
                         /> :
                         <Chip
                             icon={<Public/>}
                             label={<FormattedMessage id="cartography.displayedOnMapAccessibleThroughLink" />}
                             color="secondary"
                             variant="outlined"
                         />
                 }
                 </ListItem>
             }
            </MarkerProperties>
            <ThumbnailGallery photos={marker.markerGalleryAssetThumbnail()} />
        </span>
    );
};

export const MarkerDetailHeader: React.FC<{
    marker: Marker,
    markerCategories: MarkerCategory[],
}> = ({
    marker,
    markerCategories,
}) => {
    return (
        <>
            <MarkerTitle icon={marker.icon(markerCategories).icon}>
                <CopyTextToClipboard
                    text={marker.name()}
                    onCopy={() => toast.success(<FormattedMessage id="copied" />)}
                >
                    <span>{marker.name()}</span>
                </CopyTextToClipboard>
            </MarkerTitle>
            <Divider/>
        </>
    );
};

export const MarkerProperties: React.FC<{
    marker: Marker,
    markerCategories: MarkerCategory[],
    children?: ReactNode
}> = ({
    marker,
    markerCategories,
    children
}) => {
    const {locale} = useIntl();
    const getMarkerCategoryByCode = (categoryCode: string): MarkerCategory|undefined => {
        return markerCategories.filter((category: MarkerCategory) => category.code === categoryCode).shift();
    };

    return (
        <List dense sx={{paddingX: 1}}>
            {
                <ListItem disableGutters >
                    <Box
                        data-testid="marker-categories"
                        sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            flexWrap: 'wrap',
                            width: '100%',
                            '& > *': {
                                margin: 0.5,
                            },
                        }}
                    >
                    {
                        marker.categories().map((categoryCode: string): ReactNode => (
                            <Chip
                                sx={{margin: 0.5}}
                                data-testid="marker-category"
                                key={categoryCode}
                                icon={<MarkerIcon icon={getMarkerCategoryByCode(categoryCode)?.icon || ''}/>}
                                label={getMarkerCategoryByCode(categoryCode)?.label(locale) || categoryCode}
                                variant="outlined"
                            />
                        ))
                    }
                    </Box>
                </ListItem>
            }
            {
                marker.address() &&
                <ListItem disableGutters data-testid="marker-address">
                    <MarkerPropertyIcon>
                        <Room/>
                    </MarkerPropertyIcon>
                    <CopyTextToClipboard
                        text={marker.address()}
                        onCopy={() => toast.success(<FormattedMessage id="copied" />)}
                    >
                        <ListItemText primary={marker.address()}/>
                    </CopyTextToClipboard>
                </ListItem>
            }
            {
                marker.description() &&
                <ListItem disableGutters data-testid="marker-description" >
                    <MarkerPropertyIcon>
                        <Description/>
                    </MarkerPropertyIcon>
                    <ListItemText primary={marker.description()}/>
                </ListItem>
            }
            {
                marker.link() &&
                <ListItem disableGutters data-testid="marker-link">
                    <MarkerPropertyIcon>
                        <Link/>
                    </MarkerPropertyIcon>
                    <ListItemText primary={<a href={marker.link()}>{marker.link()}</a>}/>
                </ListItem>
            }
            {children}
        </List>
    );
};
