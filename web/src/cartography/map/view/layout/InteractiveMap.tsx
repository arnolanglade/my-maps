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
    Box,
    Menu,
    MenuItem,
    PopoverPosition,
} from "@material-ui/core";
import {Add, Edit, Photo} from "@material-ui/icons";
import Geocoder from "react-map-gl-geocoder";
import {MarkerIcon, IconButton} from "../../../component";
import {
    MapViewport,


} from "../../domain/map";
import {SearchResult, SearchResultProperties} from "../../domain/search-result";
import {Marker} from "../../domain/marker";

const useStyles = makeStyles((theme) => ({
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
    mapAction: {
        position: 'absolute',
        zIndex: 1000,
        width: 52,
        [theme.breakpoints.down('sm')]: {
            top: 60,
            right: 0,
        },
        [theme.breakpoints.up('sm')]: {
            top: 10,
            right: 10,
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
    isReadOnlyModeEnabled: boolean,
    isEditModeEnabled: boolean,
    onViewportChange: (mapViewport: MapViewport) => void,
    onMarkerClick: (marker: Marker) => void,
    isDraggableMarker?: (marker: Marker) => boolean,
    onSearchResultClear?: () => void,
    onSearchResultSelect?: (marker: Marker) => void,
    onMarkerDraggedToNewLocation?: (latitude: number, longitude: number) => void,
    onManualMarkerAddition?: (marker: Marker) => void,
    onCreateMapDialogOpen?: () => void,
    onEditMapDialogOpen?: () => void,
    onGalleryButtonClick?: () => void,
}> = ({
    markers,
    searchResult,
    mapViewport,
    isDraggableMarker,
    isReadOnlyModeEnabled,
    isEditModeEnabled,
    onViewportChange,
    onSearchResultClear,
    onSearchResultSelect,
    onMarkerClick,
    onMarkerDraggedToNewLocation,
    onManualMarkerAddition,
    onCreateMapDialogOpen,
    onEditMapDialogOpen,
    onGalleryButtonClick,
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
        if (isEditModeEnabled) {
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

            {
                !isReadOnlyModeEnabled &&
                <Box className={classes.mapAction}>
                    <IconButton
                        title="cartography.createMap"
                        placement="right"
                        id="create-map"
                        onClick={onCreateMapDialogOpen}
                    >
                        <Add/>
                    </IconButton>

                    {
                        isEditModeEnabled &&
                        <>
                            <IconButton
                                title="cartography.editMap"
                                placement="right"
                                id="edit-map"
                                onClick={onEditMapDialogOpen}
                            >
                                <Edit/>
                            </IconButton>
                            <IconButton
                                    title="cartography.editMap"
                                    placement="right"
                                    id="map-gallery"
                                    onClick={onGalleryButtonClick}
                                >
                                    <Photo/>
                            </IconButton>
                        </>
                        
                    }
                </Box>
            }

            <ReactMapGL
                ref={mapReference}
                {...mapViewport}
                width="100%"
                height="100%"
                mapStyle="mapbox://styles/mapbox/streets-v9"
                mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                onViewportChange={handleViewportChange}
                onClick={(event: MapEvent) => {
                    if (event.rightButton && isEditModeEnabled) {
                        setMarkerPosition({latitude: event.lngLat[1], longitude: event.lngLat[0]});
                    }
                }}
            >
                {
                    !isReadOnlyModeEnabled &&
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
                            onSearchResultSelect && onSearchResultSelect(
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
                        mapRef={mapReference}
                        onViewportChange={handleGeocoderViewportChange}
                        mapboxApiAccessToken="pk.eyJ1IjoiYXJub2xhbmdsYWRlIiwiYSI6ImNrMW96MnpqYzBsOTkzb29pb2hvNWRyeDQifQ.tZHIS8QcR0QB9i9mkQeTOg"
                    />
                }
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
                                draggable={isDraggableMarker && isDraggableMarker(marker)}
                                onDraggedToNewLocation={onMarkerDraggedToNewLocation}
                            />
                        );
                    })
                }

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
