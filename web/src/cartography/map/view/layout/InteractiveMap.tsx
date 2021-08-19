import React, {useCallback, useRef, useState, MouseEvent} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import ReactMapGL, {
    MapRef,
    MapEvent,
    GeolocateControl,
    Marker as MapboxMarker,
    NavigationControl,
    ScaleControl
} from "react-map-gl";
import {
    Menu,
    MenuItem,
    PopoverPosition
} from "@material-ui/core";
import Geocoder from "react-map-gl-geocoder";
import {MarkerIcon} from "../../../component";
import {
    SearchResult,
    MapViewport,
    Marker,
    SearchResultProperties
} from "../../domain";

const useStyles = makeStyles((theme) => ({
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
    geocoderContainer: {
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
    },
    marker: {
        cursor: 'pointer',
        fill: theme.palette.info.main,
    },
}));

const MapMarker: React.FC<{
    marker: Marker,
    draggable?: boolean,
    onClick: (marker: Marker) => void,
    onDraggedToNewLocation?: (latitude: number, longitude: number) => void
}> = ({marker, draggable = false, onClick, onDraggedToNewLocation}) => {
    const classes = useStyles();
    const iconSize = 16;

    return (
        <MapboxMarker
            key={marker.markerId()}
            longitude={marker.longitude()}
            latitude={marker.latitude()}
            draggable={draggable}
            onDragEnd={(event: { lngLat: [number, number]}) => {
                if (onDraggedToNewLocation) {
                    onDraggedToNewLocation(event.lngLat[1], event.lngLat[0])
                }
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
                <MarkerIcon
                    icon={marker.icon()}
                    color="#FFFFFF"
                    size={iconSize}
                    className={classes.marker}
                    onClick={() => {
                        if (!draggable) {
                            onClick(marker);
                        }
                    }}
                />
            </div>
        </MapboxMarker>
    );
};

const InteractiveMap: React.FC<{
    markers?: Marker[],
    searchResult?: Marker,
    mapViewport: MapViewport,
    isEditable: boolean,
    isDraggableMarker: (marker: Marker) => boolean,
    onViewportChange: (mapViewport: MapViewport) => void,
    onSearchResultCleared: () => void,
    onSearchResultSelected: (marker: Marker) => void,
    onMarkerClick: (marker: Marker) => void,
    onMarkerDraggedToNewLocation: (latitude: number, longitude: number) => void,
    onManualMarkerAddition?: (marker: Marker) => void,
}> = ({
    markers,
    searchResult,
    mapViewport,
    isDraggableMarker,
    isEditable,
    onViewportChange,
    onSearchResultCleared,
    onSearchResultSelected,
    onMarkerClick,
    onMarkerDraggedToNewLocation,
    onManualMarkerAddition
}) => {
    const classes = useStyles();
    const {formatMessage, locale} = useIntl();
    const mapReference = useRef<MapRef|null>(null);
    const geocoderContainerReference = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [mapMenuPosition, setMapMenuPosition] = useState<PopoverPosition>();
    const [markerPosition, setMarkerPosition] = useState<{ latitude: number, longitude: number }>();

    const handleViewportChange = useCallback(
        (newMapViewport) => onViewportChange(newMapViewport),
        [onViewportChange]
    );

    const handleGeocoderViewportChange = useCallback(
        (newViewport) => {
            return handleViewportChange({
                ...newViewport,
                ...{transitionDuration: 1000}
            });
        },
        [handleViewportChange]
    );

    const openMapMenu = (event: MouseEvent<HTMLDivElement>) => {
        if (isEditable) {
            event.preventDefault();
            setMapMenuPosition({
                top: event.clientY - 4,
                left: event.clientX - 2,
            });
        }
    };

    const addMarkerManually = () => {
        if (markerPosition && onManualMarkerAddition) {
            onManualMarkerAddition(Marker.fromLocation(markerPosition.latitude, markerPosition.longitude));
        }
        setMapMenuPosition(undefined);
        setMarkerPosition(undefined);
    };

    return (
        <span onContextMenu={openMapMenu}>
            <Menu
                keepMounted
                open={Boolean(mapMenuPosition)}
                onClose={addMarkerManually}
                anchorReference="anchorPosition"
                anchorPosition={mapMenuPosition}
            >
                <MenuItem onClick={addMarkerManually}>{formatMessage({id: 'cartography.addMarker'})}</MenuItem>
            </Menu>

            <div
                ref={geocoderContainerReference}
                className={classes.geocoderContainer}
            />

            <ReactMapGL
                ref={mapReference}
                {...mapViewport}
                width="100%"
                height="100%"
                mapStyle="mapbox://styles/mapbox/streets-v9"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                onViewportChange={handleViewportChange}
                onClick={(event: MapEvent) => {
                    if (event.rightButton && isEditable) {
                        setMarkerPosition({latitude: event.lngLat[1], longitude: event.lngLat[0]});
                    }
                }}
            >
                <Geocoder
                    trackProximity={true}
                    language={locale}
                    inputValue={searchQuery}
                    containerRef={geocoderContainerReference}
                    placeholder={formatMessage({id: 'cartography.geocoderPlaceholder'})}
                    marker={false}
                    zoom={mapViewport.zoom && 16 < mapViewport.zoom ? mapViewport.zoom : 16}
                    onResult={(event: { result: SearchResult }) => {
                        setSearchQuery('');
                        onSearchResultSelected(
                            Marker.fromSearchResult(event.result)
                        );
                    }}
                    onClear={onSearchResultCleared}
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
                    mapRef={mapReference}
                    onViewportChange={handleGeocoderViewportChange}
                    mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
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

                {
                    markers?.map((marker: Marker) => {
                        return (
                            <MapMarker
                                key={marker.markerId()}
                                marker={marker}
                                onClick={onMarkerClick}
                                draggable={isDraggableMarker(marker)}
                                onDraggedToNewLocation={onMarkerDraggedToNewLocation}
                            />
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
        </span>
    );
};

export default InteractiveMap;
