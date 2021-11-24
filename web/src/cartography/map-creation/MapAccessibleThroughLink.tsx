import React, {useEffect, useState} from 'react';
import {useParams} from 'react-router-dom';
import {getMap,} from './map/use-cases/map';
import {Map} from "./map/domain/map";
import {AppBar, Divider, IconButton as Icon, Paper, styled, Toolbar, Typography} from "@material-ui/core";
import {MarkerDetail} from "./map/MarkerDrawer";
import {ChevronLeft} from "@material-ui/icons";
import {Marker} from "./map/domain/marker";
import {InteractiveMapProvider, MapMarker, MapWithMarker} from "./map/InteractiveMap";
import {AppContent, MenuDrawer, DrawerHeaderWithTitle} from "../common";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'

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

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await getMap(mapId);
            setSelectedMap(map);
        })();
    }, [mapId]);

    if (!selectedMap) {
        return null;
    }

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
                        {selectedMap.name()}
                    </Typography>
                </Toolbar>
            </AppBar>
            <AppContent>
                <InteractiveMapProvider>
                    <MenuDrawer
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
                    <MapWithMarker
                        renderMarker={(marker: Marker) => (
                            <MapMarker
                                key={marker.markerId()}
                                marker={marker}
                                onClick={openMarkerDrawer}
                            />
                        )}
                    />
                </InteractiveMapProvider>
            </AppContent>
        </>
    );
}

export default MapAccessibleThroughLink;

