import React, {useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {Marker} from "../../map-service";
import {Avatar, Divider, Drawer, IconButton, Grid, TextField} from "@material-ui/core";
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
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    markerDescription: {
        padding: theme.spacing(1),
    },
    drawerCategory: {
        margin: theme.spacing(0.5, 0.5),
    },
    drawerHeaderIcon: {
        width: 20,
        height: 20,
        stroke: 'none',
    },
}));

const MarkerDrawer: React.FC<{
    markerToDisplay?: Marker,
    mapId?: string,
    addMarkerToMap: (marker: Marker) => void,
    deleteMarkerFromMap: (marker: Marker) => void,
    closeDrawer: () => void,
}> = ({markerToDisplay, mapId, addMarkerToMap, deleteMarkerFromMap, closeDrawer}) => {
    const classes = useStyles();
    const [marker, setMarker] = React.useState<Marker>();

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    useEffect(() => {
        if (markerToDisplay) {
            setMarker(markerToDisplay)
        }
    }, [markerToDisplay]);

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
            <div className={classes.drawerHeader}>
                <Grid container alignItems="stretch">
                    <Grid item xs={1}>
                        <svg className={classes.drawerHeaderIcon}>
                            <use xlinkHref={`${icons}#${marker?.icon}-15`}/>
                        </svg>
                    </Grid>
                    <Grid item xs={11}>
                        {
                            marker?.addedToMap ?
                            marker?.placeName :
                            <TextField
                                value={marker?.placeName}
                                fullWidth={true}
                                onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                                    if (marker) {
                                        marker.placeName = event.target.value;
                                        setMarker(marker);
                                    }
                                }}
                            />
                        }
                    </Grid>
                </Grid>
                <IconButton onClick={closeDrawer}>
                    <ChevronLeftIcon/>
                </IconButton>
            </div>
            <Divider/>
            {
                mapId &&
                <>
                    <div className={classes.markerAction}>
                        {
                            !marker?.addedToMap ?
                            <IconButton onClick={() => {
                                if (marker) {
                                    addMarkerToMap(marker);
                                }
                            }}>
                                <Avatar>
                                    <AddIcon/>
                                </Avatar>
                            </IconButton>
                            :
                            <IconButton onClick={() => {}}>
                                <Avatar>
                                    <DeleteIcon onClick={() => {
                                        if (marker) {
                                            deleteMarkerFromMap(marker);
                                        }
                                    }}/>
                                </Avatar>
                            </IconButton>
                        }
                    </div>
                    <Divider/>
                </>
            }
            <div className={classes.markerDescription}>
                {
                    marker?.placeCategories?.map(
                        category => {
                            return <Chip
                                key={category}
                                className={classes.drawerCategory}
                                label={category}
                                variant="outlined"
                            />
                        }
                    )
                }
                <p>
                    {marker?.placeAddress}
                </p>
            </div>
        </Drawer>
    );
};

export default MarkerDrawer;
