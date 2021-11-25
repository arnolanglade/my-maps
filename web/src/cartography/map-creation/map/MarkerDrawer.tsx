import React, {ReactNode, useContext, useEffect, useState} from "react";
import {Add, Delete, Edit, Check, Description, Link, Room, ChevronLeft} from "@material-ui/icons";
import {
    Divider,
    Grid,
    TextField,
    Chip,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    FormControlLabel,
    Checkbox,
    styled, Paper, IconButton as Icon
} from "@material-ui/core";
import {DrawerHeaderWithTitle, IconButton, MarkerIcon, MenuDrawer} from "../../common";
import {MarkerCategoryState} from "./domain/map";
import CategoryAutocomplete from "../marker-category/CategoryAutocomplete";
import {useIntl} from "react-intl";
import {Marker} from "./domain/marker";
import {Category} from "../marker-category/domain";
import CopyToClipboard from "react-copy-to-clipboard";
import {toast} from "react-toastify";
import {addMarkerToMap, deleteMarkerFromMap, editMarkerOnMap, getMap} from "./use-cases/map";
import {InteractiveMapContext} from "./InteractiveMap";

export const MarkerPropertyIcon = styled(ListItemIcon)(({theme}) => ({
    minWidth: 34,
}));

export const MarkerCategory = styled(Chip)(({theme}) => ({
    margin: theme.spacing(0.5, 0.5),
}));

export const MarkerInformation = styled("div")(({theme}) => ({
    padding: theme.spacing(1),
    '& .MuiTextField-root': {
        marginTop: theme.spacing(2),
    },
}));

export const MarkerTitleContainer = styled("div")(({theme}) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));

export const MarkerAction = styled("div")(({theme}) => ({
    textAlign: 'center',
}));

const MarkerTitle: React.FC<{ icon: string }> = ({icon, children}) => (
    <MarkerTitleContainer>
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
    onSwitchToMarkerEditionButtonClick?: () => void,
}> = ({
    isMarkerActionsDisplayed,
    onSwitchToMarkerEditionButtonClick = () => {}
}) => {
    const {formatMessage} = useIntl();
    const context = useContext(InteractiveMapContext);

    const deleteMarkerFromSelectedMap = async (mapId: string, marker?: Marker) => {
        if (!marker) return;
        try {
            const newMap = await deleteMarkerFromMap(mapId, marker);
            context.refreshMap(newMap);
            context.closeMarkerDrawer();
            toast.success(formatMessage({id: 'cartography.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    return (
        <>
            <MarkerTitle icon={context.openedMarker?.icon()||''}>
                {context.openedMarker?.name()}
            </MarkerTitle>
            <Divider/>
            {
                isMarkerActionsDisplayed &&
                <>
                    <MarkerAction data-testid="marker-action">
                        <IconButton
                            id="update-action"
                            title="cartography.updateMarker"
                            placement="left"
                            onClick={() => context.enableMarkerEdition()}
                        >
                            <Edit/>
                        </IconButton>
                        <IconButton
                            id="delete-action"
                            title="cartography.deleteMarker"
                            placement="right"
                            onClick={() => deleteMarkerFromSelectedMap(context.map?.mapId()||'', context.openedMarker)}
                        >
                            <Delete/>
                        </IconButton>
                    </MarkerAction>
                    <Divider/>
                </>
            }

            <MarkerInformation>
                {
                    context.openedMarker?.categories().map(
                        (category: MarkerCategoryState): ReactNode => {
                            return <MarkerCategory
                                        key={category.code}
                                        icon={<MarkerIcon icon={category.icon}/>}
                                        label={category.code}
                                        variant="outlined"
                                    />
                        }
                    )
                }
                <List dense>
                    {
                        context.openedMarker?.address() &&
                        <ListItem disableGutters>
                            <MarkerPropertyIcon>
                                <Room />
                            </MarkerPropertyIcon>
                            <CopyToClipboard
                                text={context.openedMarker?.address()}
                                onCopy={() => toast.success(formatMessage({id: 'copied'}))}
                            >
                                <ListItemText primary={context.openedMarker?.address()} />
                            </CopyToClipboard>
                        </ListItem>
                    }
                    {
                        context.openedMarker?.description() &&
                        <ListItem disableGutters>
                            <MarkerPropertyIcon>
                                <Description />
                            </MarkerPropertyIcon>
                            <ListItemText primary={context.openedMarker?.description()} />
                        </ListItem>
                    }
                    {
                        context.openedMarker?.link() &&
                        <ListItem disableGutters>
                            <MarkerPropertyIcon>
                                <Link />
                            </MarkerPropertyIcon>
                            <ListItemText primary={<a href={context.openedMarker?.link()}>{context.openedMarker?.link()}</a>}/>
                        </ListItem>
                    }
                </List>
            </MarkerInformation>
        </>
    );
};

export const MarkerEditionForm: React.FC = () => {
    const {formatMessage} = useIntl();
    const context = useContext(InteractiveMapContext);
    const [marker, setMarker] = useState<Marker>();

    useEffect(() => {
        setMarker(context.openedMarker)
    }, [context]);

    const addMarkerOnSelectedMap = async (mapId: string, marker: Marker) => {
        try {
            const newMap = await addMarkerToMap(mapId, marker);
            context.closeSearchResultDrawer();
            context.refreshMap(newMap);
            context.openMarkerDrawer(newMap.getLastAddedMarker());
            toast.success(formatMessage({id: 'cartography.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const editMarkerOnSelectedMap = async (mapId: string, marker: Marker) => {
        try {
            const newMap = await editMarkerOnMap(mapId, marker);
            context.refreshMap(newMap);
            context.openMarkerDrawer(marker);
            toast.success(formatMessage({id: 'cartography.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    if (!context || !context.map || !marker) {
        return null;
    }

    const mapId = context.map.mapId();

    return (
        <>
            <MarkerTitle icon={marker.icon()}>
                <TextField
                    value={marker.name()}
                    aria-label="marker-name"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setMarker(marker.editName(event.target.value));
                    }}
                />
            </MarkerTitle>
            <Divider/>
            <MarkerAction data-testid="marker-action">
                {
                    marker.isAddedToTheMap() ?
                        <IconButton
                            id="update-action"
                            title="cartography.sendForm"
                            placement="right"
                            onClick={() => {
                                editMarkerOnSelectedMap(mapId, marker);
                            }}
                        >
                            <Check/>
                        </IconButton>
                        :
                        <IconButton
                            id="add-action"
                            title="cartography.addMarker"
                            placement="right"
                            onClick={() => {
                                addMarkerOnSelectedMap(mapId, marker);
                            }}
                        >
                            <Add/>
                        </IconButton>
                }

            </MarkerAction>
            <Divider/>
            <MarkerInformation data-testid="marker-edition-form">
                <CategoryAutocomplete
                    value={marker.turnMarkerCategoriesToCategories()}
                    onChange={(selectedCategories: Category[]): void => {
                        setMarker(marker.editCategories(selectedCategories));
                    }}
                />
                <TextField
                    value={marker.address()}
                    label={formatMessage({id: 'address'})}
                    aria-label="marker-address"
                    multiline
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setMarker(marker.editAddress(event.target.value));
                    }}
                />
                <TextField
                    value={marker.description()}
                    label={formatMessage({id: 'description'})}
                    aria-label="marker-description"
                    multiline
                    rows={8}
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setMarker(marker.editDescription(event.target.value));
                    }}
                />
                <TextField
                    value={marker.link()}
                    label={formatMessage({id: 'link'})}
                    aria-label="marker-link"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        setMarker(marker.editLink(event.target.value));
                    }}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={marker.hideOnMapAccessibleThroughLink()}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                setMarker(marker.editHideOnMapAccessibleThroughLink(event.target.checked));
                            }}
                            color="primary"
                        />
                    }
                    label={formatMessage({id: 'cartography.hideOnMapAccessibleThroughLink'})}
                />
            </MarkerInformation>
        </>
    );
};

const EditionDrawerPaper = styled(Paper)(({theme}) => ({
    position: 'absolute',
    bottom: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        height: 'calc(100vh - 307px)',
        top: 250,
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
        paddingTop: 55,
        height: 'calc(100vh - 119px)',
    },
}));

export const EditionMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <MenuDrawer
            open={Boolean(context.openedMarker)}
            PaperProps={{ component : EditionDrawerPaper }}
        >
        {context.isMarkerEditionModeEnabled ? <MarkerEditionForm /> : <MarkerDetail isMarkerActionsDisplayed={true}/>}
        </MenuDrawer>
    );
};

const ReadOnlyDrawerPaper = styled(Paper)(({theme}) => ({
    position: 'absolute',
    bottom: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        height: 'calc(100vh - 307px)',
        top: 250,
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
    },
}));

export const ReadOnlyMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <MenuDrawer
            open={Boolean(context.openedMarker)}
            PaperProps={{ component : ReadOnlyDrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <Icon onClick={() => context.closeMarkerDrawer()}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />

            <MarkerDetail isMarkerActionsDisplayed={false} />
        </MenuDrawer>
    );
};
