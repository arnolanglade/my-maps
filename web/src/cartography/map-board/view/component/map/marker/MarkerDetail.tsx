import React, {ReactNode, useContext} from "react";
import {Marker} from "../../../../domain/map/marker";
import {MarkerCategory} from "../../../../domain/marker-category/marker-category";
import {FormattedMessage, useIntl} from "react-intl";
import {toast} from "react-toastify";
import {Box, Button, Chip, Divider, List, ListItem, ListItemIcon, ListItemText, styled} from "@material-ui/core";
import {Delete, Description, Edit, Link, Public, Room, VpnLock} from "@material-ui/icons";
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

const MarkerCategories = styled(Box)(({theme}) => ({
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    width: '100%',
    '& > *': {
        margin: theme.spacing(0.5),
    },
}));

const MarkerCategoryChip = styled(Chip)(({theme}) => ({
    margin: theme.spacing(0.5, 0.5),
}));

const MarkerPropertyIcon = styled(ListItemIcon)(() => ({
    minWidth: 34,
}));

const MarkerInformation = styled("div")(({theme}) => ({
    padding: theme.spacing(0, 1),
}));

const MarkerAction = styled("div")(({theme}) => ({
    textAlign: 'center',
    padding: theme.spacing(1, 0),
}));

export const MarkerDetail: React.FC<{
    marker: Marker,
    markerCategories: MarkerCategory[],
    isMarkerActionsDisplayed: boolean
    isPremiumActionsDisplayed: boolean
    onDeleteMarker?: () => void,
    onEnableEditionForm?: () => void,
}> = ({
    marker,
    markerCategories,
    isMarkerActionsDisplayed,
    isPremiumActionsDisplayed,
    onDeleteMarker,
    onEnableEditionForm,
}) => {
    const {formatMessage, locale} = useIntl();
    const context = useContext(InteractiveMapContext);
    const getMarkerCategoryByCode = (categoryCode: string): MarkerCategory|undefined => {
        return markerCategories.filter((category: MarkerCategory) => category.code === categoryCode).shift();
    };

    return (
        <span data-testid="marker-detail">
            <MarkerTitle icon={marker.icon(markerCategories).icon}>
                <CopyTextToClipboard
                    text={marker.name()}
                    onCopy={() => toast.success(formatMessage({id: 'copied'}))}
                >
                    <span>{marker.name()}</span>
                </CopyTextToClipboard>
            </MarkerTitle>
            <Divider/>
            {
                isMarkerActionsDisplayed &&
                <>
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
                </>
            }

            <MarkerInformation>
                <List dense>
                    {
                        <ListItem
                            disableGutters
                        >
                            <MarkerCategories data-testid="marker-categories">
                                {
                                    marker.categories().map(
                                        (categoryCode: string): ReactNode => (
                                            <MarkerCategoryChip
                                                data-testid="marker-category"
                                                key={categoryCode}
                                                icon={<MarkerIcon icon={getMarkerCategoryByCode(categoryCode)?.icon || ''}/>}
                                                label={getMarkerCategoryByCode(categoryCode)?.label(locale) || categoryCode}
                                                variant="outlined"
                                            />
                                        )
                                    )
                                }
                            </MarkerCategories>
                        </ListItem>
                    }
                    {
                        marker.address() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-address"
                        >
                            <MarkerPropertyIcon>
                                <Room/>
                            </MarkerPropertyIcon>
                            <CopyTextToClipboard
                                text={marker.address()}
                                onCopy={() => toast.success(formatMessage({id: 'copied'}))}
                            >
                                <ListItemText primary={marker.address()}/>
                            </CopyTextToClipboard>
                        </ListItem>
                    }
                    {
                        marker.description() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-description"
                        >
                            <MarkerPropertyIcon>
                                <Description/>
                            </MarkerPropertyIcon>
                            <ListItemText primary={marker.description()}/>
                        </ListItem>
                    }
                    {
                        marker.link() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-link"
                        >
                            <MarkerPropertyIcon>
                                <Link/>
                            </MarkerPropertyIcon>
                            <ListItemText primary={<a href={marker.link()}>{marker.link()}</a>}/>
                        </ListItem>
                    }
                    {
                        context.map.accessibleThroughLink() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-visibility"
                        >
                            {
                                marker.hideOnMapAccessibleThroughLink() ?
                                    <Chip
                                        icon={<VpnLock/>}
                                        label={formatMessage({id: 'cartography.hiddenOnMapAccessibleThroughLink'})}
                                        color="primary"
                                        variant="outlined"
                                    /> :
                                    <Chip
                                        icon={<Public/>}
                                        label={formatMessage({id: 'cartography.displayedOnMapAccessibleThroughLink'})}
                                        color="secondary"
                                        variant="outlined"
                                    />
                            }
                        </ListItem>
                    }
                </List>
                <ThumbnailGallery
                    photos={marker.markerGalleryAssetThumbnail()}
                />
            </MarkerInformation>
        </span>
    );
};
