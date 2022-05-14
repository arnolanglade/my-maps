import React, {ReactNode, useContext, useEffect, useState} from "react";
import {
    Add, Delete, Edit, Check, Description, Link, Room, ChevronLeft, Public, VpnLock, Cancel
} from "@material-ui/icons";
import {
    Divider, Grid, TextField, Chip, List, ListItem, ListItemIcon, ListItemText, FormControlLabel,
    Checkbox, styled, Paper, IconButton as Icon, Hidden, Button, Box,
} from "@material-ui/core";
import {DrawerHeaderWithTitle, MarkerIcon, MenuDrawer, useIsMobileDevice} from "../../../../common";
import CategoryAutocomplete from "../marker-category/CategoryAutocomplete";
import {FormattedMessage, useIntl} from "react-intl";
import {MarkerCategory} from "../../../domain/marker-category/marker-category";
import CopyToClipboard from "react-copy-to-clipboard";
import {toast} from "react-toastify";
import {InteractiveMapContext} from "./InteractiveMap";
import {Marker} from "../../../domain/map/marker";
import {OpenSelectAssetDialogButton} from "./SelectAssetDialog";
import {AuthContext} from "../../../../../application/auth";
import ThumbnailGallery from "react-photo-gallery";
import {desktopDrawerWidth} from "../../../../common/Drawer";

const MarkerPropertyIcon = styled(ListItemIcon)(() => ({
    minWidth: 34,
}));

const MarkerCategoryChip = styled(Chip)(({theme}) => ({
    margin: theme.spacing(0.5, 0.5),
}));

const MarkerInformation = styled("div")(({theme}) => ({
    padding: theme.spacing(0, 1),
    '& .MuiTextField-root': {
        marginTop: theme.spacing(2),
    },
}));

const MarkerTitleContainer = styled("div")(({theme}) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
    [theme.breakpoints.down('sm')]: {
        minHeight: 48
    },
}));

const MarkerAction = styled("div")(({theme}) => ({
    textAlign: 'center',
    padding: theme.spacing(1, 0),
}));

const MarkerActionButton = styled(Button)(({theme}) => ({
    margin: theme.spacing(0.5,0),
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

const MarkerTitle: React.FC<{ icon: string }> = ({icon, children}) => (
    <MarkerTitleContainer data-testid="marker-title">
        <Grid container alignItems="stretch">
            <Grid item xs={1} style={{textAlign: 'center'}}>
                <MarkerIcon icon={icon}/>
            </Grid>
            <Grid item xs={11}>
                {children}
            </Grid>
        </Grid>
    </MarkerTitleContainer>
);

export const MarkerDetail: React.FC<{
    isMarkerActionsDisplayed: boolean
    isPremiumActionsDisplayed: boolean
}> = ({
    isMarkerActionsDisplayed,
    isPremiumActionsDisplayed,
}) => {
    const {formatMessage, locale} = useIntl();
    const context = useContext(InteractiveMapContext);

    if (!context.openedMarker) {
        return null;
    }

    return (
        <span data-testid="marker-detail">
            <MarkerTitle icon={context.getMarkerIcon(context.openedMarker).icon}>
                <CopyTextToClipboard
                    text={context.openedMarker.name()}
                    onCopy={() => toast.success(formatMessage({id: 'copied'}))}
                >
                    <span>{context.openedMarker.name()}</span>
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
                            onClick={context.deleteMarkerFromTheMap}
                            startIcon={<Delete />}
                        >
                            <FormattedMessage id="delete" />
                        </MarkerActionButton>
                        {' '}
                        <MarkerActionButton
                            data-testid="enable-edition-mode-action"
                            color="primary"
                            variant="contained"
                            onClick={context.enableMarkerEdition}
                            startIcon={<Edit />}
                        >
                            <FormattedMessage id="edit" />
                        </MarkerActionButton>
                        {' '}
                        {isPremiumActionsDisplayed &&
                            <OpenSelectAssetDialogButton
                                mapId={context.map.mapId()}
                                marker={context.openedMarker}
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
                                    context.openedMarker.categories().map(
                                        (categoryCode: string): ReactNode => (
                                            <MarkerCategoryChip
                                                data-testid="marker-category"
                                                key={categoryCode}
                                                icon={<MarkerIcon icon={context.getMarkerCategoryByCode(categoryCode)?.icon||''}/>}
                                                label={context.getMarkerCategoryByCode(categoryCode)?.label(locale)||categoryCode}
                                                variant="outlined"
                                            />
                                        )
                                    )
                                }
                            </MarkerCategories>
                        </ListItem>
                    }
                    {
                        context.openedMarker.address() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-address"
                        >
                            <MarkerPropertyIcon>
                                <Room />
                            </MarkerPropertyIcon>
                            <CopyTextToClipboard
                                text={context.openedMarker.address()}
                                onCopy={() => toast.success(formatMessage({id: 'copied'}))}
                            >
                                <ListItemText primary={context.openedMarker.address()} />
                            </CopyTextToClipboard>
                        </ListItem>
                    }
                    {
                        context.openedMarker.description() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-description"
                        >
                            <MarkerPropertyIcon>
                                <Description />
                            </MarkerPropertyIcon>
                            <ListItemText primary={context.openedMarker.description()} />
                        </ListItem>
                    }
                    {
                        context.openedMarker.link() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-link"
                        >
                            <MarkerPropertyIcon>
                                <Link />
                            </MarkerPropertyIcon>
                            <ListItemText primary={<a href={context.openedMarker.link()}>{context.openedMarker.link()}</a>}/>
                        </ListItem>
                    }
                    {
                        context.map.accessibleThroughLink() &&
                        <ListItem
                            disableGutters
                            data-testid="marker-visibility"
                        >
                            {
                                context.openedMarker.hideOnMapAccessibleThroughLink() ?
                                <Chip
                                    icon={<VpnLock />}
                                    label={formatMessage({id: 'cartography.hiddenOnMapAccessibleThroughLink'})}
                                    color="primary"
                                    variant="outlined"
                                /> :
                                <Chip
                                    icon={<Public />}
                                    label={formatMessage({id: 'cartography.displayedOnMapAccessibleThroughLink'})}
                                    color="secondary"
                                    variant="outlined"
                                />
                            }
                        </ListItem>
                    }
                </List>
                <ThumbnailGallery
                    photos={context.openedMarker.markerGalleryAssetThumbnail()}
                />
            </MarkerInformation>
        </span>
    );
};

export const MarkerEditionForm: React.FC<{
    marker: Marker
    markerCategories: MarkerCategory[],
    onCancelButton: () => void,
}> = ({marker, markerCategories, onCancelButton}) => {
    const {formatMessage} = useIntl();
    const context = useContext(InteractiveMapContext);
    const [currentMarker, setMarker] = useState<Marker>(marker);

    if (!marker) {
        return null;
    }

    const getMarkerCategories = (marker: Marker) => {
        return markerCategories
            .filter((category: MarkerCategory) => currentMarker.categories().includes(category.code))
            .sort((a, b) => marker.categories().indexOf(a.code) - marker.categories().indexOf(b.code));
    }

    const editMarkerProperty = (key: string, value: string|MarkerCategory[]|boolean) => {
        setMarker(currentMarker.editMarker(key, value))
    }

    return (
        <span data-testid="edition-marker-form">
            <MarkerTitle icon={context.getMarkerIcon(marker).icon}>
                <TextField
                    value={currentMarker.name()}
                    aria-label="marker-name"
                    inputProps={{ "data-testid": "marker-name" }}
                    fullWidth={true}
                    onChange={
                        (event: React.ChangeEvent<HTMLInputElement>): void => editMarkerProperty('name', event.target.value)
                    }
                />
            </MarkerTitle>
            <MarkerInformation data-testid="marker-edition-form">
                <CategoryAutocomplete
                    markerCategories={markerCategories.filter((category: MarkerCategory) => category.icon !== '')}
                    value={getMarkerCategories(marker)}
                    onChange={(selectedCategories: MarkerCategory[]): void => editMarkerProperty('categories', selectedCategories)}
                />
                <TextField
                    value={currentMarker.address()}
                    label={formatMessage({id: 'address'})}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    aria-label="marker-address"
                    inputProps={{ "data-testid": "marker-address" }}
                    multiline
                    fullWidth={true}
                    onChange={
                        (event: React.ChangeEvent<HTMLInputElement>): void => editMarkerProperty('address', event.target.value)
                    }
                />
                <TextField
                    value={currentMarker.description()}
                    label={formatMessage({id: 'description'})}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    aria-label="marker-description"
                    inputProps={{ "data-testid": "marker-description" }}
                    multiline
                    minRows={8}
                    fullWidth={true}
                    onChange={
                        (event: React.ChangeEvent<HTMLInputElement>): void => editMarkerProperty('description', event.target.value)
                    }
                />
                <TextField
                    value={currentMarker.link()}
                    label={formatMessage({id: 'link'})}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    aria-label="marker-link"
                    inputProps={{ "data-testid": "marker-link" }}
                    fullWidth={true}
                    onChange={
                        (event: React.ChangeEvent<HTMLInputElement>): void => editMarkerProperty('link', event.target.value)
                    }
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={currentMarker.hideOnMapAccessibleThroughLink()}
                            data-testid="marker-hideOnMapAccessibleThroughLink"
                            onChange={
                                (event: React.ChangeEvent<HTMLInputElement>): void => editMarkerProperty('hideOnMapAccessibleThroughLink', event.target.checked)
                            }
                            color="primary"
                        />
                    }
                    label={formatMessage({id: 'cartography.hideOnMapAccessibleThroughLink'})}
                />
            </MarkerInformation>
            <MarkerAction data-testid="marker-action">
                <Button
                    data-testid="cancel-action"
                    color="primary"
                    variant="contained"
                    onClick={onCancelButton}
                    startIcon={<Cancel />}
                >
                    <FormattedMessage id="cancel" />
                </Button>
                {' '}
                {
                    marker.isAddedToTheMap() ?
                        <Button
                            data-testid="update-action"
                            color="primary"
                            variant="contained"
                            onClick={() => context.editMarkerOnTheMap(currentMarker)}
                            startIcon={<Check />}
                        >
                            <FormattedMessage id="validate" />
                        </Button>
                        :
                        <Button
                            data-testid="add-action"
                            color="primary"
                            variant="contained"
                            onClick={() => context.addMarkerToTheMap(currentMarker)}
                            startIcon={<Add />}
                        >
                            <FormattedMessage id="add" />
                        </Button>
                }
            </MarkerAction>
        </span>
    );
};

const CloseMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <>
            <DrawerHeaderWithTitle>
                <Icon data-testid="close-drawer" onClick={context.closeMarkerDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />
        </>
    );
};

export const mobileMarkerDrawerHeight = 300;
const MarkerDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1300,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        zIndex: 900,
        paddingTop: 119,
    },
}));

const SearchResultDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1300,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        zIndex: 900,
        paddingTop: 119,
    },
}));

export const EditionMarkerDrawer: React.FC<{close?: boolean}> = ({close}) => {
    const context = useContext(InteractiveMapContext);
    const {isPremiumCartographer} = useContext(AuthContext);
    const isMobileDevice = useIsMobileDevice();

    if (close) {
        context.closeMarkerDrawer();
    }

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            PaperProps={{ component : context.searchResult && isMobileDevice ? SearchResultDrawerPaper : MarkerDrawerPaper }}
        >
            <Hidden smUp>
                <CloseMarkerDrawer />
            </Hidden>
        {
            context.openedMarker && (
                context.isMarkerEditionModeEnabled ?
                <MarkerEditionForm
                    data-testid="marker-edition-form"
                    marker={context.openedMarker}
                    markerCategories={context.markerCategories}
                    onCancelButton={context.cancelMarkerEdition}
                /> :
                <MarkerDetail
                    data-testid="marker-detail"
                    isMarkerActionsDisplayed={true}
                    isPremiumActionsDisplayed={isPremiumCartographer()}
                />
            )
        }
        </MenuDrawer>
    );
};

const ReadOnlyDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1500,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        marginTop: 64,
    },
}));

export const ReadOnlyMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);
    const isMobileDevice = useIsMobileDevice();

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            PaperProps={{ component : ReadOnlyDrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <Icon data-testid="close-drawer" onClick={context.closeMarkerDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />

            <MarkerDetail
                isMarkerActionsDisplayed={false}
                isPremiumActionsDisplayed={false}
            />
        </MenuDrawer>
    );
};
