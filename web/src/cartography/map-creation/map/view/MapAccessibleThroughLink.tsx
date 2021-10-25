import React, {useCallback, useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import {getMap,} from '../use-cases/map';
import {Map, MapViewport} from "../domain/map";
import {AppBar, Divider, IconButton as Icon, Paper, styled, Toolbar, Typography} from "@material-ui/core";
import {MarkerDetail} from "./marker/MarkerDrawer";
import {ChevronLeft} from "@material-ui/icons";
import {Marker} from "../domain/marker";
import InteractiveMap from "./InteractiveMap";
import {AppContent, MenuDrawer} from "../../../common";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import {DrawerHeaderWithTitle} from "../../../common/Drawer";

const DrawerPaper = styled(Paper)(({theme}) => ({
    position: 'absolute',
    bottom: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        height: 'calc(100vh - 307px)',
        top: 250,
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
    },
}));

const MapAccessibleThroughLink: React.FC = () => {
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
            <AppContent>
                <MenuDrawer
                    variant="persistent"
                    anchor={'left'}
                    open={Boolean(selectedMarker)}
                    PaperProps={{ component : DrawerPaper }}
                >
                    <DrawerHeaderWithTitle>
                        <Icon onClick={closeMarkerDrawer}>
                            <ChevronLeft/>
                        </Icon>
                    </DrawerHeaderWithTitle>
                <Divider />
                    {
                        selectedMarker &&
                        <MarkerDetail
                            marker={selectedMarker}
                            isMarkerActionsDisplayed={false}
                        />
                    }
                </MenuDrawer>
                <InteractiveMap
                    markers={selectedMap?.markers()}
                    mapViewport={mapViewport}
                    isReadOnlyMap={true}
                    onViewportChange={setMapViewport}
                    onMarkerClick={openMarkerDrawer}
                />
            </AppContent>
        </>
    );
}

export default MapAccessibleThroughLink;

