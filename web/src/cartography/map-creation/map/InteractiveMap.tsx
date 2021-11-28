import React, {
    useCallback,
    useRef,
    useState,
    MouseEvent,
    useEffect,
    useMemo,
    useContext,
    Ref,
} from "react";
import {FormattedMessage, useIntl} from "react-intl";
import ReactMapGL, {
    MapRef,
    MapEvent,
    GeolocateControl,
    Marker as MapboxMarker,
    NavigationControl,
    ScaleControl,
    MapContext
} from "react-map-gl";
import {
    Menu,
    MenuItem,
    PopoverPosition,
    styled,
} from "@material-ui/core";
import Geocoder from "react-map-gl-geocoder";
import {MarkerIcon} from "../../common";
import {MapViewport,Map} from "./domain/map";
import {SearchResult, SearchResultProperties} from "./domain/search-result";
import {Marker} from "./domain/marker";
import {InteractiveMapProps} from "react-map-gl/src/components/interactive-map";
import {addMarkerToMap, deleteMarkerFromMap, editMarkerOnMap, getMap} from "./use-cases/map";
import {useParams} from "react-router-dom";
import {toast} from "react-toastify";
import {Category} from "../marker-category/domain";

export const InteractiveMapContext = React.createContext<{
    map: Map,
    openedMarker?: Marker,
    isMarkerEditionModeEnabled: boolean,
    refreshMap: (map?: Map) => void,
    openMarkerDrawer: (marker?: Marker) => void,
    addMarkerManually: (marker: Marker) => void,
    closeMarkerDrawer: () => void,
    openSearchResultDrawer: (marker: Marker) => void,
    enableMarkerEdition: () => void,
    disableMarkerEdition: () => void,
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => void,
    isMarkerDrawerOpened: () => boolean,
    addMarkerOnSelectedMap: () => void,
    editMarkerOnSelectedMap: () => void,
    deleteMarkerFromSelectedMap: () => void,
    editMarker: (key: string, value: string|Category[]) => void,
}>({
    map: Map.create(),
    openedMarker: undefined,
    isMarkerEditionModeEnabled: false,
    refreshMap: (map?: Map) => {},
    openMarkerDrawer: (marker?: Marker) => {},
    addMarkerManually: (marker: Marker) => {},
    closeMarkerDrawer: () => {},
    openSearchResultDrawer: (marker: Marker) => {},
    enableMarkerEdition: () => {},
    disableMarkerEdition: () => {},
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => {},
    isMarkerDrawerOpened: () => false,
    addMarkerOnSelectedMap: () => false,
    editMarkerOnSelectedMap: () => false,
    deleteMarkerFromSelectedMap: () => false,
    editMarker: (key: string, value: string|Category[]) => {},
});

export const InteractiveMapProvider: React.FC = ({children}) => {
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [openedMarker, setOpenedMarker] = useState<Marker>();
    const [isMarkerEditionModeEnabled, setIsMarkerEditionModeEnabled] = useState<boolean>(false);

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);
        })();
    }, [mapId]);

    if (!map) {
        return null;
    }

    const refreshMap = (map?: Map) => {setMap(map)};

    const openMarkerDrawer = (marker?: Marker) => {
        setOpenedMarker(marker);
        disableMarkerEdition();
    };
    const isMarkerDrawerOpened = (): boolean => {
        return Boolean(openedMarker);
    };
    const closeMarkerDrawer = () => {
        setOpenedMarker(undefined);
        disableMarkerEdition();
    };
    const editMarker = (key: string, value: string|Category[]) => {
        setOpenedMarker(openedMarker?.editMarker(key, value));
    };
    const moveMarker = (marker: Marker, newLatitude: number, newLongitude: number) => {
        setOpenedMarker(marker.move(newLatitude, newLongitude));
        setMap(map.moveMarkerToNewLocation(marker.markerId(), newLatitude, newLongitude));
    };
    const addMarkerManually = (marker: Marker) => {
        setOpenedMarker(marker);
        enableMarkerEdition();
        setMap(map.addMarker(marker));
    };

    const openSearchResultDrawer = (marker: Marker) => {
        setOpenedMarker(marker);
        enableMarkerEdition();
    };

    const enableMarkerEdition = () => {setIsMarkerEditionModeEnabled(true)};
    const disableMarkerEdition = () => {setIsMarkerEditionModeEnabled(false)};

    const addMarkerOnSelectedMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await addMarkerToMap(mapId, openedMarker);
            closeMarkerDrawer();
            refreshMap(newMap);
            openMarkerDrawer(newMap.getLastAddedMarker());
            toast.success(formatMessage({id: 'cartography.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }
    const editMarkerOnSelectedMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await editMarkerOnMap(mapId, openedMarker);
            refreshMap(newMap);
            openMarkerDrawer(openedMarker);
            toast.success(formatMessage({id: 'cartography.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const deleteMarkerFromSelectedMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await deleteMarkerFromMap(mapId, openedMarker);
            refreshMap(newMap);
            closeMarkerDrawer();
            toast.success(formatMessage({id: 'cartography.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    return (
        <InteractiveMapContext.Provider value={{
            map,
            openedMarker,
            isMarkerEditionModeEnabled,
            refreshMap,
            openMarkerDrawer,
            addMarkerManually,
            closeMarkerDrawer,
            openSearchResultDrawer,
            enableMarkerEdition,
            disableMarkerEdition,
            moveMarker,
            isMarkerDrawerOpened,
            addMarkerOnSelectedMap,
            editMarkerOnSelectedMap,
            deleteMarkerFromSelectedMap,
            editMarker,
        }}>
            {children}
        </InteractiveMapContext.Provider>
    );
};

const MapMarkerIcon = styled(MarkerIcon)(({ theme }) => ({
    cursor: 'pointer',
    fill: theme.palette.info.main,
}));

const MapMarker: React.FC<{
    marker: Marker,
    draggable: boolean,
    onClick?: (marker: Marker) => void,
    onDraggedToNewLocation: (marker: Marker, newLatitude: number, newLongitude: number) => void
}> = ({
    marker,
    draggable,
    onClick,
    onDraggedToNewLocation
}) => {
    const iconSize = 16;

    return (
        <MapboxMarker
            key={marker.markerId()}
            longitude={marker.longitude()}
            latitude={marker.latitude()}
            draggable={draggable}
            onDragEnd={(event: { lngLat: [number, number]}) => {
                onDraggedToNewLocation(marker, event.lngLat[1], event.lngLat[0])
            }}
            offsetLeft={-iconSize}
            offsetTop={-iconSize}
        >
            <div style={{
                background: marker.color(),
                width: iconSize,
                height: iconSize,
                borderRadius: '50%',
                padding: '4px',
                border: "2px solid #FFF"
            }}>
                <MapMarkerIcon
                    icon={marker.icon()}
                    color="#FFFFFF"
                    size={iconSize}
                    onClick={() => {
                        if (!draggable) {
                            onClick && onClick(marker);
                        }
                    }}
                />
            </div>
        </MapboxMarker>
    );
};

const MapGeocoder: React.FC<{
    geocoderContainerReference: Ref<HTMLDivElement>,
    mapReference: Ref<MapRef | null>,
    onSearchResultSelect: (marker: Marker) => void,
    onSearchResultClear: () => void,
    onViewportChange: (mapViewport: MapViewport) => void,
}> = ({
    geocoderContainerReference,
    mapReference,
    onSearchResultSelect,
    onSearchResultClear,
    onViewportChange,
}) => {
    const {formatMessage, locale} = useIntl();
    const [searchQuery, setSearchQuery] = useState<string>('');
    const {viewport} = useContext(MapContext);
    const onResult = useCallback((event: { result: SearchResult }) => {
        setSearchQuery('');
        onSearchResultSelect(Marker.fromSearchResult(event.result));
    }, [setSearchQuery, onSearchResultSelect]);

    return (
        <Geocoder
            trackProximity={true}
            language={locale}
            inputValue={searchQuery}
            placeholder={formatMessage({id: 'cartography.geocoderPlaceholder'})}
            marker={false}
            zoom={viewport && 16 < viewport?.zoom ? viewport?.zoom : 16}
            onResult={onResult}
            onClear={onSearchResultClear}
            render={(searchResult: SearchResult) => {
                const icon = new SearchResultProperties(searchResult.properties).extractIcon();

                return (
                    `<div class='geocoder-dropdown-item'>
                        <img class='geocoder-dropdown-icon'
                             alt="${icon}"
                             src='https://unpkg.com/@mapbox/maki@6.1.0/icons/${icon}-15.svg'>
                        <span class='geocoder-dropdown-text'>
                            <strong>${searchResult.text}</strong>
                        </span>
                    </div>
                    <div class="mapboxgl-ctrl-geocoder--suggestion-address">
                        ${searchResult.place_name}
                    </div>`
                );
            }}
            containerRef={geocoderContainerReference}
            mapRef={mapReference}
            onViewportChange={onViewportChange}
            mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
        />
    )
}

const MapGeocoderContainer = styled("div")(({ theme }) => ({
    position: 'absolute',
    left: 10,
    top: 10,
    zIndex: 1200,
    [theme.breakpoints.down('sm')]: {
        width: 'calc(100% - 20px)',
    },
    [theme.breakpoints.up('sm')]: {
        width: 480,
    },
}));

type MapGlProps = InteractiveMapProps & {
    hideMapGeocode?: boolean,
    onSearchResultSelect?: (marker: Marker) => void,
    onSearchResultClear?: () => void,
    handleGeocoderViewportChange?: (mapViewport: MapViewport) => void,
    onSearchResultDrag?:  (marker: Marker, newLatitude: number, newLongitude: number) => void,
}

export const MapGL: React.FC<MapGlProps> = ({
    hideMapGeocode,
    onSearchResultSelect,
    onSearchResultClear,
    handleGeocoderViewportChange,
    children,
    onSearchResultDrag,
    ...props
}) => {
    const mapReference = useRef<MapRef|null>(null);
    const geocoderContainerReference = useRef<HTMLDivElement|null>(null);
    const [searchResult, setSearchResult] = useState<Marker>();

    const moveSearchResultMarker = (newLatitude: number, newLongitude: number) => setSearchResult(
        searchResult?.move(newLatitude, newLongitude)
    );
    const displaySearchResultMarker = (marker: Marker) => setSearchResult(marker);
    const hideSearchResultMarker = () => setSearchResult(undefined);

    return (
        <>
            <MapGeocoderContainer ref={geocoderContainerReference} />
            <ReactMapGL
                {...props}
                ref={mapReference}
                width="100%"
                height="100%"
                mapStyle="mapbox://styles/mapbox/streets-v11?optimize=true"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
            >
                {
                    !hideMapGeocode && onSearchResultSelect && onSearchResultClear && handleGeocoderViewportChange && onSearchResultDrag &&
                    <>
                        <MapGeocoder
                            data-testid="map-geocoder"
                            onViewportChange={handleGeocoderViewportChange}
                            onSearchResultClear={() => {
                                onSearchResultClear();
                                hideSearchResultMarker();
                            }}
                            onSearchResultSelect={(marker: Marker): void => {
                                onSearchResultSelect(marker);
                                displaySearchResultMarker(marker);
                            }}
                            geocoderContainerReference={geocoderContainerReference}
                            mapReference={mapReference}
                        />

                        {
                            searchResult &&
                            <MapMarker
                                marker={searchResult}
                                draggable={true}
                                onDraggedToNewLocation={(marker: Marker, newLatitude: number, newLongitude: number) => {
                                    moveSearchResultMarker(newLatitude, newLongitude);
                                    onSearchResultDrag(marker, newLatitude, newLongitude);
                                }}
                            />
                        }
                    </>
                }

                {children}

                <GeolocateControl
                    positionOptions={{enableHighAccuracy: true}}
                    style={{right: 10, bottom: 30}}
                    trackUserLocation={true}
                />

                <NavigationControl style={{right: 10, bottom: 64}}/>

                <ScaleControl
                    maxWidth={100}
                    style={{left: 100, bottom: 10}}
                    unit="metric"
                />
            </ReactMapGL>
        </>
    )
}

export const MapWithoutMarker: React.FC = () => {
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

    const handleViewportChange = useCallback(
        (newMapViewport) => setMapViewport(newMapViewport),
        [setMapViewport]
    );

    return (
        <MapGL
            {...mapViewport}
            hideMapGeocode={false}
            onViewportChange={handleViewportChange}
        />
    )
}

type MapWithMarker = MapGlProps&{onMarkerClick?: (marker: Marker) => void}

export const MapWithMarker: React.FC<MapWithMarker> = ({
    children,
    onMarkerClick,
    ...props
}) => {
    const context = useContext(InteractiveMapContext);

    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
    });

    const handleViewportChange = useCallback(
        (newMapViewport) => setMapViewport({
            ...newMapViewport,
            ...{transitionDuration: 0}
        }),
        [setMapViewport]
    );

    const refreshViewport = useCallback(
        () => handleViewportChange(context.map.refreshViewport(mapViewport)),
        [context.map, mapViewport, handleViewportChange]
    );

    useEffect(() => {
        context.closeMarkerDrawer();
        refreshViewport();
    }, [context.map.mapId()]);

    const isDraggableMarker = (marker: Marker): boolean => {
        return marker.isIdentifiedBy(context.openedMarker?.markerId()) && context.isMarkerEditionModeEnabled;
    }

    const markers = useMemo(() => context.map.markers().map(
        (marker: Marker) => (
            <MapMarker
                key={marker.markerId()}
                marker={marker}
                onClick={(marker: Marker) => {
                    onMarkerClick && onMarkerClick(marker);
                    context.openMarkerDrawer(marker);
                }}
                draggable={isDraggableMarker(marker)}
                onDraggedToNewLocation={context.moveMarker}
            />
        )
    ), [context.map, context.moveMarker, context.isMarkerEditionModeEnabled]);

    return (
        <MapGL
            {...mapViewport}
            {...props}
            onViewportChange={handleViewportChange}
            onSearchResultSelect={context.openSearchResultDrawer}
            onSearchResultClear={context.closeMarkerDrawer}
            onSearchResultDrag={context.moveMarker}
            handleGeocoderViewportChange={handleViewportChange}
        >
            {children}
            {markers}
        </MapGL>
    )
}

type MarkerPosition = { latitude: number, longitude: number };

export const InteractiveMap: React.FC<MapWithMarker> = ({
    ...props
}) => {
    const context = useContext(InteractiveMapContext);
    const [rightClickMenuPosition, setRightClickMenuPosition] = useState<PopoverPosition>();
    const [markerPosition, setMarkerPosition] = useState<MarkerPosition>();

    const openRightClickMenu = (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault();
        setRightClickMenuPosition({
            top: event.clientY - 4,
            left: event.clientX - 2,
        });
    };

    const closeRightClickMenu = () => {
        setRightClickMenuPosition(undefined);
        setMarkerPosition(undefined);
    };

    const addMarkerManually = (markerPosition: MarkerPosition) => {
        context.addMarkerManually(Marker.fromLocation(markerPosition.latitude, markerPosition.longitude))
        closeRightClickMenu();
    };

    return (
        <span
            onContextMenu={openRightClickMenu}
            onClick={() => setRightClickMenuPosition(undefined)}
            data-testid="interactive-map-container"
        >
            <Menu
                keepMounted
                open={Boolean(rightClickMenuPosition)}
                anchorReference="anchorPosition"
                anchorPosition={rightClickMenuPosition}
            >
                <MenuItem onClick={() => markerPosition && addMarkerManually(markerPosition)}>
                    <FormattedMessage id="cartography.addMarker" />
                </MenuItem>
            </Menu>

            <MapWithMarker
                {...props}
                onClick={(event: MapEvent) => {
                    if (event.rightButton) {
                        setMarkerPosition({latitude: event.lngLat[1], longitude: event.lngLat[0]});
                    }
                }}
            >
            </MapWithMarker>
        </span>
    );
};
