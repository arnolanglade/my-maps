import React, {useState, useEffect, useCallback} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {InteractiveMap, MapListDrawer,} from "./layout";
import {getMap,} from '../use-case';
import {
    MapViewport,
    Map,
    Marker,
} from "../domain";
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
import {Cancel, ChevronLeft, Close, Photo} from "@material-ui/icons";
import PageLayout from "../../PageLayout";
import {useIntl} from "react-intl";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    title: {
        padding: theme.spacing(1),
        width: '100%'
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        justifyContent: 'flex-end',
    },
}));

const MapGallery: React.FC = () => {
    const classes = useStyles();
    const history = useHistory();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    const closeGallery = () => history.push(`/maps/${map?.mapId()}`)

    return (
        <>
            <PageLayout
                title={map?.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    onDrawerClosed={() => setMapListDrawerState(false)}
                />

                <div className={classes.header}>
                    <Typography variant="h5" className={classes.title}>
                        {formatMessage({id: 'cartography.photoGallery'})}
                    </Typography>
                    <Icon onClick={closeGallery}>
                        <Cancel fontSize={"large"}/>
                    </Icon>
                </div>

                <Divider/>
            </PageLayout>
        </>
    );
}

export default MapGallery;

