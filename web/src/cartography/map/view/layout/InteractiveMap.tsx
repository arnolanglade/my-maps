import React, {useCallback, useEffect, useRef, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {WebMercatorViewportOptions} from "viewport-mercator-project";
import ReactMapGL, {
    GeolocateControl,
    Marker as MapboxMarker,
    NavigationControl,
    ScaleControl
} from "react-map-gl";
import Geocoder from "react-map-gl-geocoder";
import {Marker, SearchResult} from "../../map-service";
import {extractIconFromSearchResult, createMarkerFromSearchResult} from "../../map-service";
import MarkerIcon from "./MarkerIcon";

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

const InteractiveMap: React.FC<{
    markers?: Marker[],
    searchResult?: Marker,
    mapViewport: WebMercatorViewportOptions,
    editedMarkerId?: string,
    onViewportChange: (mapViewport: WebMercatorViewportOptions) => void,
    clearSearchResult: () => void,
    searchResultSelected: (marker: Marker) => void,
    openMarkerDrawer: (marker: Marker) => void,
}> = ({markers, searchResult, mapViewport, editedMarkerId, onViewportChange, clearSearchResult, searchResultSelected, openMarkerDrawer}) => {
    const classes = useStyles();
    const {formatMessage, locale} = useIntl();
    const mapReference = useRef<ReactMapGL>(null);
    const geocoderContainerReference = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [markersToDisplay, setMarkersToDisplay] = useState<Marker[]>();

    useEffect(() => {
        if (!markers) return;
        setMarkersToDisplay(markers);
    }, [markers]);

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

    return (
        <>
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
                    zoom={mapViewport.zoom && 16 < mapViewport.zoom ? mapViewport.zoom : 16}
                    onResult={(event: { result: SearchResult }) => {
                        const marker = createMarkerFromSearchResult(event.result);

                        setSearchQuery('');
                        searchResultSelected(marker);
                    }}
                    onClear={clearSearchResult}
                    render={(searchResult: SearchResult) => {
                        const icon = extractIconFromSearchResult(searchResult);
                        return (
                            `<div class='geocoder-dropdown-item'>
                                <img class='geocoder-dropdown-icon'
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
                        draggable={false}
                        color={searchResult.color}
                        toggleMarkerDrawer={() => searchResult && openMarkerDrawer(searchResult)}
                    />
                }

                {
                    markersToDisplay?.map((marker: Marker) => {
                        return (
                            <MapMarker
                                draggable={editedMarkerId && editedMarkerId == marker.markerId||false}
                                onDragEnd={(event: {lngLat: number[]}) => {
                                    const newMarkers = markersToDisplay?.map((marker: Marker) => {
                                        if (editedMarkerId && editedMarkerId == marker.markerId) {
                                            marker.latitude = event.lngLat[1];
                                            marker.longitude = event.lngLat[0];
                                            console.error(event)
                                            console.error(marker)
                                        }

                                        return marker;
                                    });

                                    console.error(newMarkers)
                                    setMarkersToDisplay(newMarkers);
                                }}
                                key={marker.markerId}
                                color={marker.color}
                                marker={marker}
                                toggleMarkerDrawer={() => openMarkerDrawer  (marker)}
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
        </>
    );
};

const MapMarker: React.FC<{
    marker: Marker,
    color: string,
    draggable: boolean
    toggleMarkerDrawer: (marker: Marker) => void,
    onDragEnd?: (event: {lngLat: number[]}) => void
}> = ({marker, color, draggable, onDragEnd, toggleMarkerDrawer}) => {
    const classes = useStyles();
    const iconSise = 16;

    return (
        <MapboxMarker
            key={marker.markerId}
            draggable={draggable}
            onDragEnd={onDragEnd}
            longitude={marker.longitude}
            latitude={marker.latitude}
            offsetLeft={-iconSise / 2}
            offsetTop={-iconSise / 2}
        >
            <div style={{
                background: color,
                width: iconSise,
                height: iconSise,
                borderRadius: '50%',
                padding: '4px',
                border: "2px solid #FFF"
            }}>
                <MarkerIcon
                    icon={marker.icon}
                    color="#FFFFFF"
                    size={iconSise}
                    className={classes.marker}
                    onClick={() => toggleMarkerDrawer(marker)}
                />
            </div>
        </MapboxMarker>
    );
};

export default InteractiveMap;
