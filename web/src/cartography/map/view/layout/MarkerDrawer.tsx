import React, {useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {Divider, Drawer, Grid, TextField} from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';
import {Add ,Delete ,Edit, Check} from "@material-ui/icons";
import Chip from "@material-ui/core/Chip";
import MarkerIcon from "./MarkerIcon";
import {IconButton} from "../../../component";
import {extractIconFromCategories, iconSet, Marker} from "../../domain";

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
    marker: Marker,
    isMarkerActionsDisplayed: boolean
    onDeleteMarkerFromMap: (marker: Marker) => void,
    onSwitchToMarkerEditionButtonClick: () => void,
}> = ({marker, isMarkerActionsDisplayed, onDeleteMarkerFromMap, onSwitchToMarkerEditionButtonClick}) => {
    const classes = useStyles();

    return (
        <>
            <MarkerTitle icon={marker.icon}>
                {marker.name}
            </MarkerTitle>
            <Divider />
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
                    marker.categories?.map(
                        category => {
                            return <Chip
                                key={category}
                                icon={<MarkerIcon icon={category}/>}
                                className={classes.markerCategory}
                                label={category}
                                variant="outlined"
                            />
                        }
                    )
                }
                <p>
                    {marker.address}
                </p>
            </div>
        </>
    );
};

const MarkerEditionForm: React.FC<{
    marker: Marker,
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
}> = ({marker, onAddMarkerToMap, onEditMarkerOnMap}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [markerName, setMarkerName] = React.useState<string>('');
    const [markerCategories, setMarkerCategories] = React.useState<string[]>();

    useEffect(() => {
        setMarkerName(marker.name);
        setMarkerCategories(marker.categories);
    }, [marker]);

    return (
        <>
            <MarkerTitle icon={extractIconFromCategories(markerCategories||[])}>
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
                    marker.addedToMap ?
                            <IconButton
                                id="update-action"
                                title="cartography.sendForm"
                                placement="right"
                                onClick={() => {
                                    marker.categories = markerCategories;
                                    marker.name = markerName;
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
                                    marker.categories = markerCategories;
                                    marker.name = markerName;
                                    onAddMarkerToMap(marker);
                                }}
                            >
                                <Add/>
                            </IconButton>
                }

            </div>
            <Divider/>
            <div className={classes.markerInformation}>
                <Autocomplete
                    multiple
                    freeSolo
                    options={iconSet}
                    aria-label="marker-categories"
                    value={markerCategories || []}
                    renderTags={(categories, getTagProps) =>
                        categories.map((category, index) => (
                            <Chip
                                {...getTagProps({index})}
                                icon={<MarkerIcon icon={category}/>}
                                variant="outlined"
                                key={category}
                                label={category}
                            />
                        ))
                    }
                    renderOption={(category: string) => (
                        <>
                            <MarkerIcon icon={category}/>
                            <span className={classes.categoryOption}>{category}</span>
                        </>
                    )}
                    renderInput={(params) => (
                        <TextField
                            {...params}
                            variant="standard"
                            label={formatMessage({id: 'cartography.categories'})}
                            placeholder={formatMessage({id: 'cartography.addCategoriesToMarker'})}
                        />
                    )}
                    onChange={(event: any, newCategories: string[] | null) => {
                        if (null !== newCategories) {
                            markerCategories?.concat(newCategories);
                            setMarkerCategories(newCategories);
                        }
                    }}
                />
                <p>
                    {marker.address}
                </p>
            </div>
        </>
    );
};

const MarkerDrawer: React.FC<{
    marker?: Marker,
    isMarkerEditionModeEnabled: boolean,
    onSwitchMarkerEditionMode: (editionMode: boolean) => void,
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
    onDeleteMarkerFromMap: (marker: Marker) => void,
}> = ({marker, isMarkerEditionModeEnabled, onSwitchMarkerEditionMode, onAddMarkerToMap, onEditMarkerOnMap, onDeleteMarkerFromMap}) => {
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
            onClose={() => console.error('onClose')}
        >
            {
                !isMarkerEditionModeEnabled && marker &&
                    <MarkerDetail
                        marker={marker}
                        isMarkerActionsDisplayed={marker?.addedToMap||false}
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
