import React, {useState, useEffect, useCallback} from 'react';
import {useParams} from 'react-router-dom';
import {InteractiveMap,} from "./layout";
import {getMap,} from '../use-cases/map';
import {
    MapViewport,
    Map,

} from "../domain/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import {makeStyles} from "@material-ui/core/styles";
import {
    AppBar,
    Divider,
    Drawer,
    IconButton as Icon,
    Toolbar,
    Typography
} from "@material-ui/core";
import {MarkerDetail} from "./layout/MarkerDrawer";
import {ChevronLeft} from "@material-ui/icons";
import {Marker} from "../domain/marker";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    appContent: {
        width: '100%',
        position: 'absolute',
        [theme.breakpoints.down('sm')]: {
            height: 'calc(100vh - 56px)',
            top: 56,
        },
        [theme.breakpoints.up('sm')]: {
            height: 'calc(100vh - 64px)',
            top: 64,
        },
    },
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
        },
    },
    drawerHeader: {
        display: 'flex',
        justifyContent: 'flex-end',
    },
}));

const MapAccessibleThroughLink: React.FC = () => {
    const classes = useStyles();
    const {mapId} = useParams<{ mapId: string }>()
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [selectedMarker, setSelectedMarker] = useState<Marker>();
    const [isMapViewportInitialized, setMapViewportInitialized] = useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setSelectedMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    const refreshMapViewportFrom = useCallback((mapToDisplay) => {
        if (mapToDisplay) {
            setMapViewport(mapToDisplay.refreshViewport(mapViewport));
            setMapViewportInitialized(true);
        }
    }, [mapViewport]);

    useEffect(() => {
        if (!isMapViewportInitialized) {
            refreshMapViewportFrom(selectedMap);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedMap, refreshMapViewportFrom]);

    const closeMarkerDrawer = (): void => {
        setSelectedMarker(undefined);
    }

    const openMarkerDrawer = (marker: Marker): void => {
        setSelectedMarker(marker);
    }

    return (
        <>
            <AppBar>
                <Toolbar>
                    <Typography
                        variant="h6"
                        noWrap
                    >
                        {selectedMap?.name()}
                    </Typography>
                </Toolbar>
            </AppBar>
            <div className={classes.appContent}>
                <Drawer
                    variant="persistent"
                    anchor={'left'}
                    open={Boolean(selectedMarker)}
                    className={classes.drawer}
                    classes={{
                        paper: classes.drawerPaper,
                    }}
                >
                    <div className={classes.drawerHeader}>
                        <Icon onClick={closeMarkerDrawer}>
                            <ChevronLeft/>
                        </Icon>
                    </div>
                <Divider />
                    {
                        selectedMarker &&
                        <MarkerDetail
                            marker={selectedMarker}
                            isMarkerActionsDisplayed={false}
                        />
                    }
                </Drawer>
                <InteractiveMap
                    markers={selectedMap?.markers()}
                    mapViewport={mapViewport}
                    isEditModeEnabled={false}
                    isReadOnlyModeEnabled={true}
                    onViewportChange={setMapViewport}
                    onMarkerClick={openMarkerDrawer}
                />
            </div>
        </>
    );
}

export default MapAccessibleThroughLink;

