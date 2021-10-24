import React, {ReactNode} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {Add, Delete, Edit, Check, Description, Link, Room} from "@material-ui/icons";
import {Divider, Drawer, Grid, TextField, Chip, List, ListItem, ListItemIcon, ListItemText, FormControlLabel, Checkbox} from "@material-ui/core";
import {IconButton, MarkerIcon} from "../../../../common";
import {MarkerCategoryState} from "../../domain/map";
import CategoryAutocomplete from "../../../marker-category/view/CategoryAutocomplete";
import {useIntl} from "react-intl";
import {Marker} from "../../domain/marker";
import {Category} from "../../../marker-category/domain";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    drawer: {
        flexShrink: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
        },
    },
    drawerPaper: {
        position: 'absolute',
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
            height: 'calc(100vh - 307px)',
            top: 250,
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
            paddingTop: 55,
            height: 'calc(100vh - 119px)',
        },
    },
    markerAction: {
        textAlign: 'center',
    },
    markerName: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    markerInformation: {
        padding: theme.spacing(1),
        '& .MuiTextField-root': {
            marginTop: theme.spacing(2),
        },
    },
    markerCategory: {
        margin: theme.spacing(0.5, 0.5),
    },
    categoryOption: {
        margin: theme.spacing(0, 1),
    },
    textAlignCenter: {
        textAlign: 'center',
    },
    listItemIcon: {
        minWidth: 34,
    },
}));

const MarkerTitle: React.FC<{
    icon: string,
}> = ({icon, children}) => {
    const classes = useStyles();

    return (
        <div className={classes.markerName}>
            <Grid container alignItems="stretch">
                <Grid item xs={1} className={classes.textAlignCenter}>
                    <MarkerIcon icon={icon}/>
                </Grid>
                <Grid item xs={11}>
                    {children}
                </Grid>
            </Grid>
        </div>
    );
};

export const MarkerDetail: React.FC<{
    marker: Marker,
    isMarkerActionsDisplayed: boolean
    onDeleteMarkerFromMap?: (marker: Marker) => void,
    onSwitchToMarkerEditionButtonClick?: () => void,
}> = ({
          marker,
          isMarkerActionsDisplayed,
          onDeleteMarkerFromMap = (marker: Marker) => {},
          onSwitchToMarkerEditionButtonClick = () => {}
      }) => {
    const classes = useStyles();

    return (
        <>
            <MarkerTitle icon={marker.icon()}>
                {marker.name()}
            </MarkerTitle>
            <Divider/>
            {
                isMarkerActionsDisplayed &&
                <>
                    <div className={classes.markerAction} data-testid="marker-action">
                        <IconButton
                            id="update-action"
                            title="cartography.updateMarker"
                            placement="left"
                            onClick={onSwitchToMarkerEditionButtonClick}
                        >
                            <Edit/>
                        </IconButton>
                        <IconButton
                            id="delete-action"
                            title="cartography.deleteMarker"
                            placement="right"
                            onClick={() => onDeleteMarkerFromMap && onDeleteMarkerFromMap(marker)}
                        >
                            <Delete/>
                        </IconButton>
                    </div>
                    <Divider/>
                </>
            }

            <div className={classes.markerInformation}>
                {
                    marker.categories().map(
                        (category: MarkerCategoryState): ReactNode => {
                            return <Chip
                                key={category.code}
                                icon={<MarkerIcon icon={category.icon}/>}
                                className={classes.markerCategory}
                                label={category.code}
                                variant="outlined"
                            />
                        }
                    )
                }
                <List dense>
                    {
                        marker.address() &&
                        <ListItem disableGutters>
                            <ListItemIcon className={classes.listItemIcon}>
                                <Room />
                            </ListItemIcon>
                            <ListItemText primary={marker.address()} />
                        </ListItem>
                    }
                    {
                        marker.description() &&
                        <ListItem disableGutters>
                            <ListItemIcon className={classes.listItemIcon}>
                                <Description />
                            </ListItemIcon>
                            <ListItemText primary={marker.description()} />
                        </ListItem>
                    }
                    {
                        marker.link() &&
                        <ListItem disableGutters>
                            <ListItemIcon className={classes.listItemIcon}>
                                <Link />
                            </ListItemIcon>
                            <ListItemText primary={<a href={marker.link()}>{marker.link()}</a>}/>
                        </ListItem>
                    }
                </List>
            </div>
        </>
    );
};

const MarkerEditionForm: React.FC<{
    marker: Marker,
    onMarkerUpdate: (marker: Marker) => void,
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
}> = ({
          marker,
          onMarkerUpdate,
          onAddMarkerToMap,
          onEditMarkerOnMap
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();

    return (
        <>
            <MarkerTitle icon={marker.icon()}>
                <TextField
                    value={marker.name()}
                    aria-label="marker-name"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        onMarkerUpdate(marker.editName(event.target.value));
                    }}
                />
            </MarkerTitle>
            <Divider/>
            <div className={classes.markerAction} data-testid="marker-action">
                {
                    marker.isAddedToTheMap() ?
                        <IconButton
                            id="update-action"
                            title="cartography.sendForm"
                            placement="right"
                            onClick={() => {
                                onEditMarkerOnMap(marker);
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
                                onAddMarkerToMap(marker);
                            }}
                        >
                            <Add/>
                        </IconButton>
                }

            </div>
            <Divider/>
            <div className={classes.markerInformation}>
                <CategoryAutocomplete
                    value={marker.turnMarkerCategoriesToCategories()}
                    onChange={(selectedCategories: Category[]): void => {
                        onMarkerUpdate(marker.editCategories(selectedCategories));
                    }}
                />
                <TextField
                    value={marker.address()}
                    label={formatMessage({id: 'address'})}
                    aria-label="marker-address"
                    multiline
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        onMarkerUpdate(marker.editAddress(event.target.value));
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
                        onMarkerUpdate(marker.editDescription(event.target.value));
                    }}
                />
                <TextField
                    value={marker.link()}
                    label={formatMessage({id: 'link'})}
                    aria-label="marker-link"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>): void => {
                        onMarkerUpdate(marker.editLink(event.target.value));
                    }}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={marker.hideOnMapAccessibleThroughLink()}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                onMarkerUpdate(marker.editHideOnMapAccessibleThroughLink(event.target.checked));
                            }}
                            color="primary"
                        />
                    }
                    label={formatMessage({id: 'cartography.hideOnMapAccessibleThroughLink'})}
                />
            </div>
        </>
    );
};

const MarkerDrawer: React.FC<{
    marker?: Marker,
    isMarkerEditionModeEnabled: boolean,
    onMarkerUpdate: (marker: Marker) => void,
    onSwitchMarkerEditionMode: (editionMode: boolean) => void,
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
    onDeleteMarkerFromMap: (marker: Marker) => void,
}> = ({
          marker,
          isMarkerEditionModeEnabled,
          onMarkerUpdate,
          onSwitchMarkerEditionMode,
          onAddMarkerToMap,
          onEditMarkerOnMap,
          onDeleteMarkerFromMap
      }) => {
    const classes = useStyles();

    return (
        <Drawer
            variant="persistent"
            anchor={'left'}
            open={Boolean(marker)}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
        >
            {
                !isMarkerEditionModeEnabled && marker &&
                <MarkerDetail
                    marker={marker}
                    isMarkerActionsDisplayed={marker?.isAddedToTheMap() || false}
                    onDeleteMarkerFromMap={onDeleteMarkerFromMap}
                    onSwitchToMarkerEditionButtonClick={() => onSwitchMarkerEditionMode(true)}
                />
            }
            {
                isMarkerEditionModeEnabled && marker &&
                <MarkerEditionForm
                    marker={marker}
                    onMarkerUpdate={onMarkerUpdate}
                    onAddMarkerToMap={onAddMarkerToMap}
                    onEditMarkerOnMap={onEditMarkerOnMap}
                />
            }
        </Drawer>
    );
};

export default MarkerDrawer;
