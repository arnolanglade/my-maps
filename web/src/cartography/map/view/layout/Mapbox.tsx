import React, {useCallback, useRef, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {Marker, SearchResult} from "../../map-service";
import ReactMapGL, {
    GeolocateControl, InteractiveMapProps,
    Marker as MapboxMarker,
    NavigationControl,
    ScaleControl,
    ViewState
} from "react-map-gl";
import Geocoder from "react-map-gl-geocoder";
import icons from "./marker.svg";
import mapboxgl from 'mapbox-gl';
import {WebMercatorViewport} from 'react-map-gl';
import {WebMercatorViewportOptions} from "viewport-mercator-project";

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
        zIndex: 2000,
        [theme.breakpoints.down('sm')]: {
            width: 'calc(100% - 20px)',
        },
        [theme.breakpoints.up('sm')]: {
            width: 480,
        },
    },
    marker: {
        cursor: 'pointer',
        width: 26,
        height: 26,
        stroke: 'none',
        fill: theme.palette.info.main,
    },
}));

const Mapbox: React.FC<{
    markers?: Marker[],
    searchResult?: Marker,
    searchResultSelected: (marker: Marker) => void,
    openMarkerDrawer: (marker: Marker) => void,
}> = ({markers, searchResult, searchResultSelected, openMarkerDrawer}) => {
    const classes = useStyles();
    const {formatMessage, locale} = useIntl();
    const mapReference = useRef<ReactMapGL>(null);
    const geocoderContainerReference = useRef<HTMLDivElement>(null);
    const [searchQuery, setSearchQuery] = useState<string>('');
    const [bounds, setBounds] = useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<WebMercatorViewportOptions>({
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5
    });

    if (markers && !bounds) {
        const bounds = markers.reduce(function (bounds, marker) {
            return bounds.extend([marker.longitude, marker.latitude]);
        }, new mapboxgl.LngLatBounds([markers[0].longitude, markers[0].latitude], [markers[0].longitude, markers[0].latitude]));

        const {longitude, latitude, zoom} = new WebMercatorViewport(mapViewport)
            .fitBounds([[bounds.getWest(), bounds.getSouth()], [bounds.getEast(), bounds.getNorth()]], {
                padding: 100,
            });

        console.error(bounds.getCenter())
        setBounds(true);
        setMapViewport({
            longitude, latitude, zoom
        });
    }


    // const bounds = new mapboxgl.LngLatBounds();
    // markers?.forEach((marker: Marker) => {
    //     console.error(marker);
    //     bounds.extend({ lng: marker.latitude, lat: marker.longitude });
    // });
    // const center = bounds.sw;
    // console.error(center)

    const handleViewportChange = useCallback(
        (newViewport) => setMapViewport(newViewport),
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
                    onResult={(event: { result: SearchResult }) => {
                        const searchResult = event.result;
                        const marker = {
                            markerId: searchResult.id,
                            latitude: searchResult.center[1],
                            longitude: searchResult.center[0],
                            icon: searchResult.properties.maki || 'marker',
                            placeName: searchResult.text,
                            placeAddress: searchResult.place_name,
                            placeCategories: searchResult.properties.category?.split(',') || [],
                            addedToMap: false
                        };

                        setSearchQuery('');
                        searchResultSelected(marker);
                    }}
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
                    searchResult &&
                    <MapMarker
                        marker={searchResult}
                        color="#f34b21"
                        toggleMarkerDrawer={() => searchResult && openMarkerDrawer(searchResult)}
                    />
                }

                {
                    markers?.map((marker) => {
                        return (
                            <MapMarker
                                key={marker.markerId}
                                color="#2196f3"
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
    toggleMarkerDrawer: (marker: Marker) => void,
}> = ({marker, color, toggleMarkerDrawer}) => {
    const classes = useStyles();

    return (
        <MapboxMarker
            key={marker.markerId}
            longitude={marker.longitude}
            latitude={marker.latitude}
        >
            <svg
                onClick={() => toggleMarkerDrawer(marker)}
                className={classes.marker}
                style={{
                    fill: color,
                }}
            >
                <use xlinkHref={`${icons}#${marker.icon}-15`}/>
            </svg>
        </MapboxMarker>
    );
};

export default Mapbox;
