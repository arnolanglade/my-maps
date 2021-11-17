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
import {useIntl} from "react-intl";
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

const MapMarkerIcon = styled(MarkerIcon)(({ theme }) => ({
    cursor: 'pointer',
    fill: theme.palette.info.main,
}));

const MapMarker: React.FC<{
    marker: Marker,
    draggable?: boolean,
    onClick?: (marker: Marker) => void,
    onDraggedToNewLocation?: (marker: Marker, newLatitude: number, newLongitude: number) => void
}> = ({
    marker,
    draggable = false,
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
                onDraggedToNewLocation && onDraggedToNewLocation(marker, event.lngLat[1], event.lngLat[0])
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

const MapGL: React.FC<InteractiveMapProps> = (props) => {
    return (
        <ReactMapGL
            {...props}
            width="100%"
            height="100%"
            mapStyle="mapbox://styles/mapbox/streets-v11?optimize=true"
            mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
        >
            {props.children}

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
    )
}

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

    return (
        <Geocoder
            trackProximity={true}
            language={locale}
            inputValue={searchQuery}
            placeholder={formatMessage({id: 'cartography.geocoderPlaceholder'})}
            marker={false}
            zoom={viewport && 16 < viewport?.zoom ? viewport?.zoom : 16}
            onResult={(event: { result: SearchResult }) => {
                setSearchQuery('');
                onSearchResultSelect(
                    Marker.fromSearchResult(event.result)
                );
            }}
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
            onViewportChange={handleViewportChange}
        />
    )
}

export const MapWithMarker: React.FC<{map: Map, onMarkerClick: (marker: Marker) => void}> = ({map, onMarkerClick}) => {
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
    });

    const handleViewportChange = useCallback(
        (newMapViewport) => setMapViewport(newMapViewport),
        [setMapViewport]
    );

    useEffect(() => {
        handleViewportChange(map.refreshViewport(mapViewport))
    }, [map, mapViewport, handleViewportChange]);

    const markers = useMemo(() => map.markers().map(
        (marker: Marker) => (
            <MapMarker
                key={marker.markerId()}
                marker={marker}
                onClick={onMarkerClick}
            />
        )
    ), [map.markers()]);

    return (
        <MapGL
            {...mapViewport}
            onViewportChange={handleViewportChange}
        >
            {markers}
        </MapGL>
    )
}

const GeocoderContainer = styled("div")(({ theme }) => ({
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

const InteractiveMap: React.FC<{
    map: Map,
    searchResult?: Marker,
    onMarkerClick: (marker: Marker) => void,
    isDraggableMarker?: (marker: Marker) => boolean,
    onSearchResultClear: () => void,
    onSearchResultSelect: (marker: Marker) => void,
    onMarkerDraggedToNewLocation?: (marker: Marker, newLatitude: number, newLongitude: number) => void,
    onManualMarkerAddition?: (marker: Marker) => void,
}> = ({
    map,
    searchResult,
    isDraggableMarker,
    onSearchResultClear,
    onSearchResultSelect,
    onMarkerClick,
    onMarkerDraggedToNewLocation,
    onManualMarkerAddition,
}) => {
    const {formatMessage} = useIntl();
    const mapReference = useRef<MapRef|null>(null);
    const geocoderContainerReference = useRef<HTMLDivElement|null>(null);
    const [rightClickMenuPosition, setRightClickMenuPosition] = useState<PopoverPosition>();
    const [markerPosition, setMarkerPosition] = useState<{ latitude: number, longitude: number }>();
    const [mapId, setMapId] = useState<string>('');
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

    useEffect(() => {
        if (map && mapId !== map.mapId()) {
            handleViewportChange(map.refreshViewport(mapViewport))
            setMapId(map.mapId())
        }
    }, [map, mapId, handleViewportChange, mapViewport]);

    const handleGeocoderViewportChange = useCallback(
        (newViewport) => {
            return handleViewportChange({
                ...newViewport,
                ...{transitionDuration: 1000}
            });
        },
        [handleViewportChange]
    );

    const openRightClickMenu = (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault();
        setRightClickMenuPosition({
            top: event.clientY - 4,
            left: event.clientX - 2,
        });
    };

    const closeRightClickMenu = () => {
        setRightClickMenuPosition(undefined);
    };

    const addMarkerManually = () => {
        if (markerPosition && onManualMarkerAddition) {
            onManualMarkerAddition(Marker.fromLocation(markerPosition.latitude, markerPosition.longitude));
        }
        closeRightClickMenu();
        setMarkerPosition(undefined);
    };

    const markers = useMemo(() => map.markers().map(
        (marker: Marker) => (
            <MapMarker
                key={marker.markerId()}
                marker={marker}
                onClick={onMarkerClick}
                draggable={isDraggableMarker && isDraggableMarker(marker)}
                onDraggedToNewLocation={onMarkerDraggedToNewLocation}
            />
        )
    ), [map.markers()]);

    return (
        <span onContextMenu={openRightClickMenu}>
            <Menu
                keepMounted
                open={Boolean(rightClickMenuPosition)}
                onClose={addMarkerManually}
                anchorReference="anchorPosition"
                anchorPosition={rightClickMenuPosition}
            >
                <MenuItem onClick={addMarkerManually}>{formatMessage({id: 'cartography.addMarker'})}</MenuItem>
            </Menu>

            <GeocoderContainer ref={geocoderContainerReference} />

            <ReactMapGL
                ref={mapReference}
                {...mapViewport}
                width="100%"
                height="100%"
                mapStyle="mapbox://styles/mapbox/streets-v11?optimize=true"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                onViewportChange={handleViewportChange}
                onClick={(event: MapEvent) => {
                    if (event.rightButton) {
                        setMarkerPosition({latitude: event.lngLat[1], longitude: event.lngLat[0]});
                    }
                }}
            >
                <MapGeocoder
                    onViewportChange={handleGeocoderViewportChange}
                    onSearchResultClear={onSearchResultClear}
                    onSearchResultSelect={onSearchResultSelect}
                    geocoderContainerReference={geocoderContainerReference}
                    mapReference={mapReference}
                />

                {
                    searchResult &&
                    <MapMarker
                        marker={searchResult}
                        draggable={true}
                        onClick={onMarkerClick}
                        onDraggedToNewLocation={onMarkerDraggedToNewLocation}
                    />
                }

                {markers}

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
        </span>
    );
};

export default InteractiveMap;
