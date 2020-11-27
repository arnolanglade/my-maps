import React, {useCallback, useRef, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {Marker, SearchResult} from "../../map-service";
import ReactMapGL, {GeolocateControl, Marker as MapMarker, NavigationControl, ScaleControl} from "react-map-gl";
import Geocoder from "react-map-gl-geocoder";
import {
    Avatar,
    Divider,
    Drawer,
    IconButton,
    Typography,
} from "@material-ui/core";
import Chip from '@material-ui/core/Chip';
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";
import AddIcon from "@material-ui/icons/Add";
import icons from "./marker.svg";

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
    drawerTitle: {
        padding: theme.spacing(1),
        width: '100%'
    },
    drawerPaper: {
        marginTop: 80,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
        },
    },
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    drawerHeaderIcon: {
        width: 20,
        height: 20,
        stroke: 'none',
    },
    drawerCategory: {
        margin: theme.spacing(0.5, 0.5),
    },
    mapContainer: {
        width: '100%',
        height: 'calc(100vh - 80px)',
        paddingTop: 80,
    },
    control: {
        position: 'absolute',
        right: 10,
        bottom: 30
    },
    navigationControl: {
        marginTop: 10,
    },
    scaleControl: {
        position: 'absolute',
        left: 100,
        bottom: 10
    },
    markerDescription: {
        padding: theme.spacing(1),
    },
    markerAction: {
        textAlign: 'left',
    },
    geocoderContainer: {
        position: 'absolute',
        left: 10,
        top: 90,
        [theme.breakpoints.down('sm')]: {
            width: 'calc(100% - 20px)',
        },
        [theme.breakpoints.up('sm')]: {
            width: '90%',
        },
    },
    marker: {
        cursor: 'pointer',
        width: 26,
        height: 26,
        stroke: 'none',
        fill: theme.palette.info.main,
    },
}));

const Mapbox: React.FC<{ markers?: Marker[] }> = ({markers}) => {
    const classes = useStyles();
    const {formatMessage, locale} = useIntl();
    const mapReference = useRef<ReactMapGL>(null);
    const geocoderContainerReference = useRef<HTMLDivElement>(null);
    const [displayedMarkerInDrawer, toggleMarkerDrawer] = useState<Marker | null>(null);
    const isMarkerDrawerOpen = Boolean(displayedMarkerInDrawer);
    const [searchResult, displaySearchResultOnMap] = useState<Marker | null>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [mapViewport, setMapViewport] = useState({
        latitude: 55.953252,
        longitude: -3.188267,
        zoom: 10
    });

    const handleViewportChange = useCallback(
        (newViewport) => setMapViewport(newViewport),
        []
    );

    // if you are happy with Geocoder default settings, you can just use handleViewportChange directly
    const handleGeocoderViewportChange = useCallback(
        (newViewport) => {
            const geocoderDefaultOverrides = {transitionDuration: 1000};

            return handleViewportChange({
                ...newViewport,
                ...geocoderDefaultOverrides
            });
        },
        [handleViewportChange]
    );

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    return (
        <div className={classes.mapContainer}>
            <Drawer
                variant="persistent"
                anchor={'left'}
                open={isMarkerDrawerOpen}
                className={classes.drawer}
                classes={{
                    paper: classes.drawerPaper,
                }}
                onClose={onCloseDrawer(false)}
            >
                <div className={classes.drawerHeader}>
                    <Typography variant="h5" className={classes.drawerTitle}>
                        <svg className={classes.drawerHeaderIcon}>
                            <use xlinkHref={`${icons}#${displayedMarkerInDrawer?.icon}-15`}/>
                        </svg>
                        {displayedMarkerInDrawer?.place.name}
                    </Typography>
                    <IconButton onClick={() => toggleMarkerDrawer(null)}>
                        <ChevronLeftIcon />
                    </IconButton>
                </div>
                <Divider/>
                <div className={classes.markerAction}>
                    <IconButton>
                        <Avatar>
                            <AddIcon/>
                        </Avatar>
                    </IconButton>
                </div>
                <Divider/>
                <div className={classes.markerDescription}>
                    {
                        displayedMarkerInDrawer?.place.categories?.map(
                            category => {
                                return <Chip
                                    className={classes.drawerCategory}
                                    label={category}
                                    variant="outlined"
                                />
                            }
                        )
                    }
                    <p>
                        {displayedMarkerInDrawer?.place.address}
                    </p>
                </div>
            </Drawer>

            <div
                ref={geocoderContainerReference}
                className={classes.geocoderContainer}
            />
            <ReactMapGL
                ref={mapReference}
                width="100%"
                height="100%"
                {...mapViewport}
                mapStyle="mapbox://styles/mapbox/streets-v9"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                onViewportChange={handleViewportChange}
            >
                <Geocoder
                    trackProximity={true}
                    language={locale}
                    inputValue={searchQuery}
                    containerRef={geocoderContainerReference}
                    placeholder={formatMessage({id: 'cartography.geocoderPlaceholder'})}
                    marker={false}
                    onResult={(event: { result: SearchResult }) => {
                        console.error(event)
                        const searchResult = event.result;
                        const marker = {
                            id: searchResult.id,
                            latitude: searchResult.center[1],
                            longitude: searchResult.center[0],
                            icon: searchResult.properties.maki ?? 'marker',
                            place: {
                                name: searchResult.text,
                                address: searchResult.place_name,
                                categories: searchResult.properties.category?.split(','),
                            }
                        };

                        setSearchQuery('');
                        toggleMarkerDrawer(marker);
                        displaySearchResultOnMap(marker);
                    }}
                    render={(item: { properties: { maki: string }, text: string, place_name: string }) => {
                        const icon = item.properties.maki || 'marker';
                        return (
                            `<div class='geocoder-dropdown-item'>
                                    <img class='geocoder-dropdown-icon'
                                         src='https://unpkg.com/@mapbox/maki@6.1.0/icons/${icon}-15.svg'>
                                    <span class='geocoder-dropdown-text'>
                                    <strong>${item.text}</strong>
                                    </span>
                                </div>
                                <div class="mapboxgl-ctrl-geocoder--suggestion-address">
                                    ${item.place_name}
                                </div>`
                        );
                    }}
                    mapRef={mapReference}
                    onViewportChange={handleGeocoderViewportChange}
                    mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                />

                {
                    searchResult &&
                    <MapMarker
                        key={searchResult.id}
                        longitude={searchResult.longitude}
                        latitude={searchResult.latitude}
                        offsetTop={-26}
                        offsetLeft={-13}
                    >
                        <svg
                            onClick={() => toggleMarkerDrawer(searchResult)}
                            className={classes.marker}
                        >
                            <use xlinkHref={`${icons}#${searchResult.icon}-15`}/>
                        </svg>
                    </MapMarker>
                }

                {
                    markers?.map((marker) => {
                        return (
                            <MapMarker
                                key={marker.id}
                                longitude={marker.longitude}
                                latitude={marker.latitude}
                            >
                                <svg
                                    onClick={() => toggleMarkerDrawer(marker)}
                                    className={classes.marker}
                                >
                                    <use xlinkHref={`${icons}#${marker.icon}-15`}/>
                                </svg>
                            </MapMarker>
                        );
                    })
                }

                <div className={classes.control}>
                    <GeolocateControl
                        positionOptions={{enableHighAccuracy: true}}
                        trackUserLocation={true}
                    />

                    <NavigationControl className={classes.navigationControl}/>
                </div>

                <div className={classes.scaleControl}>
                    <ScaleControl
                        maxWidth={100}
                        unit="metric"
                    />
                </div>
            </ReactMapGL>
        </div>
    );
};

export default Mapbox;
