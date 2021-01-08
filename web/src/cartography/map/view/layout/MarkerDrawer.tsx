import React, {useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {Marker, iconSet} from "../../map-service";
import {useIntl} from "react-intl";
import {Avatar, Divider, Drawer, IconButton, Grid, TextField} from "@material-ui/core";
import Autocomplete from '@material-ui/lab/Autocomplete';
import AddIcon from "@material-ui/icons/Add";
import DeleteIcon from '@material-ui/icons/Delete';
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import icons from "./marker.svg";
import Chip from "@material-ui/core/Chip";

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
    markerIcon: {
        width: 20,
        height: 20,
        stroke: 'none',
        marginLeft: 5,
        marginRight: -5,
    },
    textAlignCenter: {
        textAlign: 'center',
    },
}));

const MarkerCategories: React.FC<{
    marker: Marker,
    readOnly: boolean,
    selectedCategories: string[] | undefined,
    onCategoriesChange: (markerCategories: string[]) => void
}> = ({marker, readOnly, selectedCategories, onCategoriesChange}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();

    if (marker.addedToMap || readOnly) {
        return (
            <>
                {
                    marker.categories?.map(
                        category => {
                            return <Chip
                                key={category}
                                icon={<MarkerIcon icon={category} />}
                                className={classes.markerCategory}
                                label={category}
                                variant="outlined"
                            />
                        }
                    )
                }
            </>
        );
    }

    return (
        <>
            <Autocomplete
                multiple
                id="tags-standard"
                options={['bar', 'restaurant', 'museum', 'prout']}
                aria-label="marker-categories"
                value={selectedCategories || []}
                renderTags={(categories, getTagProps) =>
                    categories.map((category, index) => (
                        <Chip
                            {...getTagProps({ index })}
                            icon={<MarkerIcon icon={category} />}
                            variant="outlined"
                            key={category}
                            label={category}
                        />
                    ))
                }
                renderOption={(category: string) => (
                    <React.Fragment>
                        <MarkerIcon icon={category} /> <span className={classes.categoryOption}>{category}</span>
                    </React.Fragment>
                )}
                onChange={(event: any, newCategories: string[] | null) => {
                    if (null !== newCategories) {
                        selectedCategories?.concat(newCategories);
                        onCategoriesChange(newCategories);
                    }
                }}
                defaultValue={marker.categories}
                renderInput={(params) => (
                    <TextField
                        {...params}
                        variant="standard"
                        label={formatMessage({id: 'cartography.categories'})}
                        placeholder={formatMessage({id: 'cartography.addCategoriesToMarker'})}
                    />
                )}
            />
        </>
    );
};

const MarkerName: React.FC<{
    marker: Marker,
    readOnly: boolean,
    markerName: string,
    setMarkerName: (markerName: string) => void,
}> = ({marker, readOnly, markerName, setMarkerName}) => {
    if (marker.addedToMap || readOnly) {
        return (<>{markerName}</>);
    }

    return (
        <TextField
            value={markerName}
            aria-label="marker-name"
            fullWidth={true}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => setMarkerName(event.target.value)}
        />
    );
};

const MarkerAction: React.FC<{
    readOnly: boolean,
    isMarkerAddedToMap: boolean,
    addMarkerToMap: () => void,
    deleteMarkerFromMap: () => void,
}> = ({readOnly, isMarkerAddedToMap, addMarkerToMap, deleteMarkerFromMap}) => {
    const classes = useStyles();

    if (readOnly) {
        return null;
    }

    return (
        <>
            <div className={classes.markerAction} data-testid="marker-action">
                {
                    isMarkerAddedToMap ?
                        <IconButton onClick={deleteMarkerFromMap} data-testid="delete-action">
                            <Avatar>
                                <DeleteIcon/>
                            </Avatar>
                        </IconButton>
                        :
                        <IconButton onClick={addMarkerToMap} data-testid="add-action">
                            <Avatar>
                                <AddIcon/>
                            </Avatar>
                        </IconButton>
                }
            </div>
            <Divider/>
        </>
    );
};

const MarkerIcon: React.FC<{
    icon: string,
}> = ({icon}) => {
    const classes = useStyles();

    if (!iconSet.includes(icon)) {
        return null;
    }

    return (
        <svg className={classes.markerIcon}>
            <use xlinkHref={`${icons}#${icon}-15`}/>
        </svg>
    );
};

const MarkerDrawer: React.FC<{
    marker?: Marker,
    readOnly: boolean,
    addMarkerToMap: (marker: Marker) => void,
    deleteMarkerFromMap: (marker: Marker) => void,
    closeDrawer: () => void,
}> = ({marker, readOnly, addMarkerToMap, deleteMarkerFromMap, closeDrawer}) => {
    const classes = useStyles();
    const [markerName, setMarkerName] = React.useState<string>('');
    const [markerCategories, setMarkerCategories] = React.useState<string[]>();
    const [isMarkerAddedToMap, setMarkerAddedToMap] = React.useState<boolean>(false);

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    useEffect(() => {
        if (!marker) return;

        setMarkerAddedToMap(marker.addedToMap)
        setMarkerName(marker.name);
        setMarkerCategories(marker.categories);
    }, [marker]);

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
            onClose={onCloseDrawer(false)}
        >
            <Divider/>
            <div className={classes.markerName}>
                <Grid container alignItems="stretch">
                    <Grid item xs={1} className={classes.textAlignCenter}>
                        <MarkerIcon icon={marker?.icon} />
                    </Grid>
                    <Grid item xs={11}>
                        <MarkerName
                            marker={marker}
                            readOnly={readOnly}
                            markerName={markerName}
                            setMarkerName={setMarkerName}
                        />
                    </Grid>
                </Grid>
                <IconButton onClick={closeDrawer}>
                    <ChevronLeftIcon/>
                </IconButton>
            </div>
            <Divider/>
            <MarkerAction
                readOnly={readOnly}
                isMarkerAddedToMap={isMarkerAddedToMap}
                addMarkerToMap={() => {
                    marker.categories = markerCategories;
                    marker.name = markerName;
                    addMarkerToMap(marker);
                }}
                deleteMarkerFromMap={() => {
                    deleteMarkerFromMap(marker);
                }}
            />
            <div className={classes.markerInformation}>
                <MarkerCategories
                    readOnly={readOnly}
                    marker={marker}
                    onCategoriesChange={setMarkerCategories}
                    selectedCategories={markerCategories}
                />
                <p>
                    {marker.address}
                </p>
            </div>
        </Drawer>
    );
};

export default MarkerDrawer;
