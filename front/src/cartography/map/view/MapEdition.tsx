import React, {useState, useRef, useCallback, useEffect, MouseEvent, ChangeEvent} from 'react';
import {toast} from 'react-toastify';
import {useIntl} from 'react-intl';
import {getProfile, ProfileService} from '../../profile/service/profile-service';
import {isAuthenticationSessionAvailable} from '../../../identity/account/service/account-service';
import {getMap, getMapList, createNewMap, MapService, Marker, MapList} from '../service/map-service';
import ReactMapGL, {NavigationControl, ScaleControl, GeolocateControl, Marker as MapMarker} from 'react-map-gl';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import AddIcon from '@material-ui/icons/Add';
import MenuIcon from '@material-ui/icons/Menu';
import Geocoder from 'react-map-gl-geocoder'
import {
    Button,
    IconButton,
    Popover,
    Typography,
    Divider,
    Drawer,
    List,
    ListItem,
    ListItemText,
    Avatar,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Dialog,
    Toolbar,
    AppBar,
} from '@material-ui/core';
import {makeStyles} from '@material-ui/core/styles';
import {Link, useHistory} from "react-router-dom";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import Alert from "@material-ui/lab/Alert";
import icons from './marker.svg';

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    profilePopover: {
        padding: theme.spacing(2),
        width: 250,
        height: 156,
        textAlign: 'center'
    },
    profileButton: {
        color: '#FFFFFF'
    },
    profilePopoverLogoutButton: {
        top: 30,
        width: 250,
        textAlign: 'center'
    },
    openProfileButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1000
    },
    menu: {
        flexGrow: 1,
        padding: theme.spacing(1)
    },
    menuTitle: {
        flexGrow: 1,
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
        width: 25,
        stroke: 'none',
        fill: theme.palette.info.main,
    },
}));

const MapAppBar: React.FC<{
    title: string,
    openDrawer: () => void,
    openProfile: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({title, openDrawer, openProfile}) => {
    const classes = useStyles();

    return (
        <AppBar>
            <Toolbar className={classes.menu}>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    onClick={openDrawer}
                    edge="start"
                >
                    <MenuIcon/>
                </IconButton>
                <Typography variant="h6" noWrap className={classes.menuTitle}>
                    {title}
                </Typography>
                <IconButton onClick={openProfile}>
                    <AccountCircleIcon fontSize={"large"} className={classes.profileButton}/>
                </IconButton>
            </Toolbar>
        </AppBar>
    );
};

const ProfilePopover: React.FC<{
    profile?: ProfileService
    isProfilePopoverOpen: boolean,
    profilePopoverAnchor: HTMLButtonElement | null,
    closeProfilePopover: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({profile, isProfilePopoverOpen, profilePopoverAnchor, closeProfilePopover}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();

    if (!profile) {
        return null;
    }

    return (
        <Popover
            open={isProfilePopoverOpen}
            anchorEl={profilePopoverAnchor}
            onClose={closeProfilePopover}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'center',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'center',
            }}
        >
            <div className={classes.profilePopover}>
                <AccountCircleIcon fontSize={"large"} color={"primary"}/>
                <Typography variant={"h5"}>{profile.username}</Typography>
                {profile.email}
                <Link to={'/login'}>
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth={true}
                        className={classes.profilePopoverLogoutButton}
                        startIcon={<ExitToAppIcon/>}
                    >
                        {formatMessage({id: 'logout'})}
                    </Button>
                </Link>
            </div>
        </Popover>
    );
};

const MapListDrawer: React.FC<{
    isDrawerOpen: boolean,
    closeDrawer: () => void,
    openCreateMapDialog: () => void
}> = ({isDrawerOpen, closeDrawer, openCreateMapDialog}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [maps, setMaps] = useState<MapList[]>();

    useEffect(() => {
        const getAndSetMapList = async (): Promise<void> => {
            const maps = await getMapList();
            setMaps(maps);
        }

        getAndSetMapList();
    }, []);

    if (!maps) {
        return null;
    }

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    return (
        <Drawer variant="persistent" anchor={'left'}
                open={isDrawerOpen}
                className={classes.drawer}
                classes={{
                    paper: classes.drawerPaper,
                }}
                onClose={onCloseDrawer(false)}>
            <div className={classes.drawerHeader}>
                <Typography variant="h5" className={classes.drawerTitle}>
                    {formatMessage({id: 'cartography.maps.title'})}
                    <IconButton onClick={openCreateMapDialog}>
                        <Avatar>
                            <AddIcon/>
                        </Avatar>
                    </IconButton>
                </Typography>
                <IconButton onClick={closeDrawer}>
                    <ChevronLeftIcon/>
                </IconButton>
            </div>
            <Divider/>

            <List>
                {maps.map((map, index) => (
                    <ListItem button key={map.url}>
                        <ListItemText primary={map.name}/>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

const CreateMapDialog: React.FC<{
    isCreateMapDialogOpen: boolean,
    closeDialog: () => void,
}> = ({isCreateMapDialogOpen, closeDialog}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [submissionFormFailed, setSubmissionFormFailed] = useState<boolean>(false);

    const createMap = async () => {
        try {
            await createNewMap(name);
            closeDialog();
            toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        } catch (e) {
            setSubmissionFormFailed(true);
        }
    };

    return (
        <Dialog
            open={isCreateMapDialogOpen}
            fullWidth={true}
            onClose={closeDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">{formatMessage({id: 'cartography.createNewMap'})}</DialogTitle>
            <DialogContent>
                {
                    submissionFormFailed &&
                    <Alert severity="error">{formatMessage({id: 'identity.loginError'})}</Alert>
                }
                <TextField
                    autoFocus
                    margin="dense"
                    id="name"
                    label={formatMessage({id: 'name'})}
                    fullWidth
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    value={name}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={closeDialog} color="primary">
                    {formatMessage({id: 'cancel'})}
                </Button>
                <Button onClick={createMap} color="primary">
                    {formatMessage({id: 'create'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};


const Mapbox: React.FC<{ markers?: Marker[] }> = ({markers}) => {
    const classes = useStyles();
    const {formatMessage, locale} = useIntl();
    const [displayedMarker, displayMarker] = useState<Marker | null>(null);
    const isMarkerDrawerOpen = Boolean(displayedMarker);
    const mapReference = useRef<ReactMapGL>(null);
    const geocoderContainerReference = useRef<HTMLDivElement>(null);
    const [viewport, setViewport] = useState({
        latitude: 55.953252,
        longitude: -3.188267,
        zoom: 8
    });

    const handleViewportChange = useCallback(
        (newViewport) => setViewport(newViewport),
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
        []
    );

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    return (
        <div className={classes.mapContainer}>
            <Drawer variant="persistent" anchor={'left'}
                    open={isMarkerDrawerOpen}
                    className={classes.drawer}
                    classes={{
                        paper: classes.drawerPaper,
                    }}
                    onClose={onCloseDrawer(false)}>
                <div className={classes.drawerHeader}>
                    <Typography variant="h5" className={classes.drawerTitle}>
                        {displayedMarker?.place.name}
                    </Typography>
                    <IconButton onClick={() => displayMarker(null)}>
                        <ChevronLeftIcon/>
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
                    {displayedMarker?.place.description}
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
                {...viewport}
                mapStyle="mapbox://styles/mapbox/streets-v9"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                onViewportChange={handleViewportChange}
            >
                <Geocoder
                    trackProximity={true}
                    language={locale}
                    containerRef={geocoderContainerReference}
                    placeholder={formatMessage({id: 'cartography.geocoderPlaceholder'})}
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
                    markers?.map((marker) => {
                        return (
                            <MapMarker
                                key={marker.id}
                                longitude={marker.longitude}
                                latitude={marker.latitude}
                            >
                                <svg
                                    onClick={() => displayMarker(marker)}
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

const MapEdition: React.FC = () => {
    const history = useHistory();

    const [isAuthenticationSession, toggleAuthenticationSession] = useState<boolean>();
    const [profile, setProfile] = useState<ProfileService>();
    const [map, setMap] = useState<MapService>();
    const [isDrawerOpen, toggleDrawerState] = useState<boolean>(false);
    const [isCreateMapDialogOpen, toggleCreateMapDialog] = useState<boolean>(false);
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement | null>(null);
    const isProfilePopoverOpen = Boolean(profilePopoverAnchor);

    useEffect(() => {
        const getAndSetAuthenticationSession = async (): Promise<void> => {
            const isAvailable = await isAuthenticationSessionAvailable();
            toggleAuthenticationSession(isAvailable);
        }

        getAndSetAuthenticationSession();
    }, []);

    if (false === isAuthenticationSession) {
        history.push('/login');
    }

    useEffect(() => {
        const getAndSetProfile = async (): Promise<void> => {
            const profile = await getProfile();
            setProfile(profile);
        }

        getAndSetProfile();
    }, []);

    useEffect(() => {
        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap();
            setMap(map);
        }

        getAndSetMap();
    }, []);

    return (
        <div>
            <MapAppBar
                title={map ? map.name : ''}
                openDrawer={() => toggleDrawerState(true)}
                openProfile={(event) => setProfilePopoverAnchor(event.currentTarget)}
            />

            <ProfilePopover
                profile={profile}
                isProfilePopoverOpen={isProfilePopoverOpen}
                closeProfilePopover={() => setProfilePopoverAnchor(null)}
                profilePopoverAnchor={profilePopoverAnchor}
            />

            <MapListDrawer
                isDrawerOpen={isDrawerOpen}
                closeDrawer={() => toggleDrawerState(false)}
                openCreateMapDialog={() => toggleCreateMapDialog(true)}
            />

            <CreateMapDialog
                isCreateMapDialogOpen={isCreateMapDialogOpen}
                closeDialog={() => toggleCreateMapDialog(false)}
            />

            <Mapbox markers={map?.markers}/>
        </div>
    );
}

export default MapEdition;

