import React, {useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {Marker, iconSet} from "../../map-service";
import {useIntl} from "react-intl";
import {Avatar, Divider, Drawer, IconButton, Grid, TextField} from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';
import AddIcon from "@material-ui/icons/Add";
import DeleteIcon from '@material-ui/icons/Delete';
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import EditIcon from '@material-ui/icons/Edit';
import Chip from "@material-ui/core/Chip";
import MarkerIcon from "./MarkerIcon";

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
        textAlign: 'left',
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
    closeDrawer: () => void,
}> = ({icon, children, closeDrawer}) => {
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
            <IconButton onClick={closeDrawer}>
                <ChevronLeftIcon/>
            </IconButton>
        </div>
    );
};

const MarkerDetail: React.FC<{
    marker: Marker,
    readOnly: boolean
    deleteMarkerFromMap: (marker: Marker) => void,
    updateMarker: () => void,
    closeDrawer: () => void,
}> = ({marker, readOnly, deleteMarkerFromMap, updateMarker, closeDrawer}) => {
    const classes = useStyles();

    return (
        <>
            <MarkerTitle icon={marker.icon} closeDrawer={closeDrawer}>
                {marker.name}
            </MarkerTitle>
            <Divider />
            {
                !readOnly &&
                <>
                    <div className={classes.markerAction} data-testid="marker-action">
                        <IconButton
                            onClick={() => deleteMarkerFromMap(marker)}
                            data-testid="delete-action"
                        >
                            <Avatar>
                                <DeleteIcon/>
                            </Avatar>
                        </IconButton>
                        <IconButton
                            onClick={updateMarker}
                            data-testid="update-action"
                        >
                            <Avatar>
                                <EditIcon/>
                            </Avatar>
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
    addMarkerToMap: (marker: Marker) => void,
    editMarker: (marker: Marker) => void,
    closeDrawer: () => void,
}> = ({marker, addMarkerToMap, editMarker, closeDrawer}) => {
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
            <MarkerTitle icon={marker.icon} closeDrawer={closeDrawer}>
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
                            onClick={() => {
                                marker.categories = markerCategories;
                                marker.name = markerName;
                                editMarker(marker);
                            }}
                            data-testid="update-action"
                        >
                            <Avatar>
                                <EditIcon/>
                            </Avatar>
                        </IconButton>
                        :
                        <IconButton
                            onClick={() => {
                                marker.categories = markerCategories;
                                marker.name = markerName;
                                addMarkerToMap(marker);
                            }}
                            data-testid="add-action"
                        >
                            <Avatar>
                                <AddIcon/>
                            </Avatar>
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
    readOnly: boolean,
    addMarkerToMap: (marker: Marker) => void,
    editMarker: (marker: Marker) => void,
    deleteMarkerFromMap: (marker: Marker) => void,
    closeDrawer: () => void,
}> = ({marker, readOnly, addMarkerToMap, editMarker, deleteMarkerFromMap, closeDrawer}) => {
    const classes = useStyles();
    const [displayMarkerDetail, setDisplayEditForm] = React.useState<boolean>(false);

    useEffect(() => {
        setDisplayEditForm(marker?.addedToMap || readOnly);
    }, [marker, readOnly]);

    if (!marker) {
        return null;
    }

    return (
        <Drawer
            variant="persistent"
            anchor={'left'}
            open={Boolean(marker)}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
            onClose={closeDrawer}
        >
            {
                displayMarkerDetail ?
                    <MarkerDetail
                        marker={marker}
                        readOnly={readOnly}
                        deleteMarkerFromMap={deleteMarkerFromMap}
                        updateMarker={() => setDisplayEditForm(false)}
                        closeDrawer={closeDrawer}
                    />
                    :
                    <MarkerEditionForm
                        marker={marker}
                        addMarkerToMap={addMarkerToMap}
                        editMarker={editMarker}
                        closeDrawer={closeDrawer}
                    />
            }
        </Drawer>
    );
};

export default MarkerDrawer;
