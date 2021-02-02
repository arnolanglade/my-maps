import React, {ReactNode, useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {Add, Delete, Edit, Check} from "@material-ui/icons";
import {Divider, Drawer, Grid, TextField, Chip} from "@material-ui/core";
import {IconButton, MarkerIcon} from "../../../component";
import {MarkerCategory, Marker, MarkerClass} from "../../domain";
import {CategoryAutocomplete, CategoryAutocompleteOption} from "../../../category";
import {iconSet} from "../../../component";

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

const MarkerDetail: React.FC<{
    marker: MarkerClass,
    isMarkerActionsDisplayed: boolean
    onDeleteMarkerFromMap: (marker: MarkerClass) => void,
    onSwitchToMarkerEditionButtonClick: () => void,
}> = ({
          marker,
          isMarkerActionsDisplayed,
          onDeleteMarkerFromMap,
          onSwitchToMarkerEditionButtonClick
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
                            onClick={() => onDeleteMarkerFromMap(marker)}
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
                        (category: MarkerCategory): ReactNode => {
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
                <p>
                    {marker.address()}
                </p>
            </div>
        </>
    );
};

const MarkerEditionForm: React.FC<{
    marker: MarkerClass,
    onAddMarkerToMap: (marker: MarkerClass) => void,
    onEditMarkerOnMap: (marker: MarkerClass) => void,
}> = ({
          marker,
          onAddMarkerToMap,
          onEditMarkerOnMap
      }) => {
    const classes = useStyles();
    const [markerName, setMarkerName] = React.useState<string>('');
    const [markerCategories, setMarkerCategories] = React.useState<MarkerCategory[]>([]);

    useEffect(() => {
        setMarkerName(marker.name());
        setMarkerCategories(marker.categories());
    }, [marker]);

    return (
        <>
            <MarkerTitle icon={iconSet.matchFirstIconCode(markerCategories.map((category: MarkerCategory): string => category.code))}>
                <TextField
                    value={markerName}
                    aria-label="marker-name"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => setMarkerName(event.target.value)}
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
                                onEditMarkerOnMap(marker.edit(markerName, markerCategories));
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
                                onAddMarkerToMap(marker.edit(markerName, markerCategories));
                            }}
                        >
                            <Add/>
                        </IconButton>
                }

            </div>
            <Divider/>
            <div className={classes.markerInformation}>
                <CategoryAutocomplete
                    value={markerCategories.map((category: MarkerCategory) => {
                        return {
                            code: category.code,
                            label: category.code,
                            icon: category.icon
                        }
                    })}
                    onChange={(selectedCategories: CategoryAutocompleteOption[]): void => {
                        setMarkerCategories(selectedCategories.map((option: CategoryAutocompleteOption) => {
                            return {
                                code: option.code,
                                icon: option.icon
                            }
                        }));
                    }}
                />
                <p>
                    {marker.address()}
                </p>
            </div>
        </>
    );
};

const MarkerDrawer: React.FC<{
    marker?: MarkerClass,
    isMarkerEditionModeEnabled: boolean,
    onSwitchMarkerEditionMode: (editionMode: boolean) => void,
    onAddMarkerToMap: (marker: MarkerClass) => void,
    onEditMarkerOnMap: (marker: MarkerClass) => void,
    onDeleteMarkerFromMap: (marker: MarkerClass) => void,
}> = ({
          marker,
          isMarkerEditionModeEnabled,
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
                    onAddMarkerToMap={onAddMarkerToMap}
                    onEditMarkerOnMap={onEditMarkerOnMap}
                />
            }
        </Drawer>
    );
};

export default MarkerDrawer;
