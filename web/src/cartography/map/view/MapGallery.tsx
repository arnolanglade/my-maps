import React, {useState, useEffect, useCallback} from 'react';
import {useParams} from 'react-router-dom';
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
import {ChevronLeft} from "@material-ui/icons";
import PageLayout from "../../PageLayout";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
}));

const MapGallery: React.FC = () => {
    const classes = useStyles();
    const {mapId} = useParams<{ mapId: string }>()
    const [selectedMap, setSelectedMap] = useState<Map>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setSelectedMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    return (
        <>
            <PageLayout
                title={selectedMap?.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    onDrawerClosed={() => setMapListDrawerState(false)}
                />
                Gallery
            </PageLayout>
        </>
    );
}

export default MapGallery;

