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
import * as usecase from "./use-cases/map";
import {useParams} from "react-router-dom";
import {toast} from "react-toastify";
import {Category} from "../marker-category/domain";
import {askForAllCategories} from "../marker-category/use-cases";

type Icon = {
    color: string,
    icon: string ,
}
export const InteractiveMapContext = React.createContext<{
    map: Map,
    markerCategories: Category[],
    selectedMarkerCategories: string[],
    isMarkerCategoriesDrawerOpened: boolean,
    openedMarker?: Marker,
    searchResult?: Marker,
    defaultMapViewport: MapViewport,
    isMarkerEditionModeEnabled: boolean,
    toggleSelectedMarkerCategories: (markerCategories: string[]) => void,
    openSelectedMarkerCategoriesDrawer: () => void,
    closeSelectedMarkerCategoriesDrawer: () => void,
    openMarkerDrawer: (marker?: Marker) => void,
    addMarkerManually: (marker: Marker) => void,
    isDraggableMarker: (marker: Marker) => boolean,
    closeMarkerDrawer: () => void,
    openSearchResultDrawer: (marker: Marker) => void,
    getMarkerIcon: (marker: Marker) => Icon,
    getMarkerIconByCategoryCode: (categoryCode: string) => Icon,
    enableMarkerEdition: () => void,
    disableMarkerEdition: () => void,
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => void,
    isMarkerDrawerOpened: () => boolean,
    addMarkerToTheMap: () => void,
    editMarkerOnTheMap: () => void,
    deleteMarkerFromTheMap: () => void,
    editMarker: (key: string, value: string|Category[]|boolean) => void,
}>({
    map: Map.create(),
    markerCategories: [],
    selectedMarkerCategories: [],
    isMarkerCategoriesDrawerOpened: false,
    openedMarker: undefined,
    searchResult: undefined,
    defaultMapViewport: {width: 1, height: 1},
    isMarkerEditionModeEnabled: false,
    toggleSelectedMarkerCategories: (markerCategories:string[]) => [],
    openSelectedMarkerCategoriesDrawer: () => {},
    closeSelectedMarkerCategoriesDrawer: () => {},
    addMarkerManually: (marker: Marker) => {},
    openMarkerDrawer: (marker?: Marker) => {},
    isDraggableMarker: (marker?: Marker) => false,
    closeMarkerDrawer: () => {},
    openSearchResultDrawer: (marker: Marker) => {},
    getMarkerIcon: (marker: Marker) => {return { color: '', icon: '' }},
    getMarkerIconByCategoryCode: (categoryCode: string) => {return { color: '', icon: '' }},
    enableMarkerEdition: () => {},
    disableMarkerEdition: () => {},
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => {},
    isMarkerDrawerOpened: () => false,
    addMarkerToTheMap: () => false,
    editMarkerOnTheMap: () => false,
    deleteMarkerFromTheMap: () => false,
    editMarker: (key: string, value: string|Category[]|boolean) => {},
});

export const InteractiveMapProvider: React.FC<{mapProvider: (mapId: string) => Promise<Map>}> = ({children, mapProvider}) => {
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [openedMarker, setOpenedMarker] = useState<Marker>();
    const [isMarkerEditionModeEnabled, setIsMarkerEditionModeEnabled] = useState<boolean>(false);
    const [searchResult, setSearchResult] = useState<Marker>();
    const [defaultMapViewport, setDefaultMapViewport] = useState<MapViewport>({width: 1, height: 1});
    const [selectedMarkerCategories, setSelectedMarkerCategories] = React.useState<string[]>([]);
    const [isMarkerCategoriesDrawerOpened, setMarkerCategoriesDrawerState] = React.useState<boolean>(false);
    const [markerCategories, setMarkerCategories] = useState<Category[]>([]);

    const refreshMap = (map: Map) => {
        setMap(map);
        setSelectedMarkerCategories(map.markerCategories().filter((categoryCode: string) => selectedMarkerCategories.includes(categoryCode)));
    };
    const displaySearchResultMarker = (marker: Marker) => setSearchResult(marker);
    const hideSearchResultMarker = () => setSearchResult(undefined);

    const disableMarkerEdition = () => {setIsMarkerEditionModeEnabled(false)};
    const openMarkerDrawer = (marker?: Marker) => {
        setOpenedMarker(marker);
        disableMarkerEdition();
        closeSelectedMarkerCategoriesDrawer();
    };
    const isMarkerDrawerOpened = (): boolean => {
        return Boolean(openedMarker);
    };
    const closeMarkerDrawer = useCallback(() => {
        setOpenedMarker(undefined);
        hideSearchResultMarker();
        disableMarkerEdition();
    }, [setOpenedMarker]);
    const editMarker = (key: string, value: string|Category[]|boolean) => {
        setOpenedMarker(openedMarker?.editMarker(key, value));
    };
    const moveMarker = (marker: Marker, newLatitude: number, newLongitude: number) => {
        setSearchResult(searchResult?.move(newLatitude, newLongitude))
        setOpenedMarker(marker.move(newLatitude, newLongitude));
        setMap(map?.moveMarkerToNewLocation(marker.markerId(), newLatitude, newLongitude));
    };
    const isDraggableMarker = (marker: Marker): boolean => {
        return marker.isIdentifiedBy(openedMarker?.markerId()) && isMarkerEditionModeEnabled;
    }
    const addMarkerManually = (marker: Marker) => {
        setOpenedMarker(marker);
        enableMarkerEdition();
        setMap(map?.addMarker(marker));
    };
    const openSearchResultDrawer = (marker: Marker) => {
        displaySearchResultMarker(marker);
        setOpenedMarker(marker);
        enableMarkerEdition();
    };
    const getMarkerIcon = (marker: Marker): Icon => {
        for(const categoryCode in marker.categories()){
            const markerCategory = markerCategories.filter((category: Category) => category.code === marker.categories()[categoryCode] && category.icon !== '').shift();

            if(markerCategory) {
                return {
                    icon: markerCategory.icon,
                    color: markerCategory.iconColor,
                };
            }
        }

        return {
            icon: 'marker',
            color: '#2196F3',
        };
    };
    const getMarkerIconByCategoryCode = (categoryCode: string): Icon => {
        const markerCategory = markerCategories.filter((category: Category) => category.code === categoryCode).shift();

        return {
            icon: markerCategory?.icon||'',
            color: markerCategory?.iconColor||'',
        };
    };
    const enableMarkerEdition = () => setIsMarkerEditionModeEnabled(true);
    const toggleSelectedMarkerCategories = (markerCategories: string[]) => setSelectedMarkerCategories(markerCategories);
    const openSelectedMarkerCategoriesDrawer = () => {
        setMarkerCategoriesDrawerState(true);
        closeMarkerDrawer();
    };
    const closeSelectedMarkerCategoriesDrawer = () => setMarkerCategoriesDrawerState(false);

    const addMarkerToTheMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await usecase.addMarkerToMap(mapId, openedMarker);
            closeMarkerDrawer();
            refreshMap(newMap);
            openMarkerDrawer(newMap.getLastAddedMarker());
            toast.success(formatMessage({id: 'cartography.markerHasBeenAddedToMap'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const editMarkerOnTheMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await usecase.editMarkerOnMap(mapId, openedMarker);
            refreshMap(newMap);
            openMarkerDrawer(openedMarker);
            toast.success(formatMessage({id: 'cartography.markerHasBeenEdited'}));
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    const deleteMarkerFromTheMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await usecase.deleteMarkerFromMap(mapId, openedMarker);
            refreshMap(newMap);
            closeMarkerDrawer();
            toast.success(formatMessage({id: 'cartography.markerHasBeenDeletedFromMap'}));
        } catch (e) {
            console.error(e)
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    }

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await mapProvider(mapId);
            setDefaultMapViewport(map.refreshViewport({width: window.innerWidth, height: window.innerHeight}));
            setMap(map);
            setSelectedMarkerCategories(map.markerCategories());
            closeMarkerDrawer();
        })();
    }, [mapId, closeMarkerDrawer, mapProvider]);

    useEffect(() => {
        (async (): Promise<void> => {
            const markerCategories = await askForAllCategories();
            setMarkerCategories(markerCategories);
        })();
    }, []);

    if (!map) {
        return null;
    }

    return (
        <InteractiveMapContext.Provider value={{
            map,
            markerCategories,
            selectedMarkerCategories,
            isMarkerCategoriesDrawerOpened,
            openedMarker,
            searchResult,
            defaultMapViewport,
            isMarkerEditionModeEnabled,
            getMarkerIcon,
            getMarkerIconByCategoryCode,
            toggleSelectedMarkerCategories,
            openSelectedMarkerCategoriesDrawer,
            closeSelectedMarkerCategoriesDrawer,
            addMarkerManually,
            openMarkerDrawer,
            closeMarkerDrawer,
            isDraggableMarker,
            openSearchResultDrawer,
            enableMarkerEdition,
            disableMarkerEdition,
            moveMarker,
            isMarkerDrawerOpened,
            addMarkerToTheMap,
            editMarkerOnTheMap,
            deleteMarkerFromTheMap,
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
    const context = useContext(InteractiveMapContext);
    const icon = context.getMarkerIcon(marker);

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
                background: icon.color,
                width: iconSize,
                height: iconSize,
                borderRadius: '50%',
                padding: '4px',
                border: "2px solid #FFF"
            }}>
                <MapMarkerIcon
                    icon={icon.icon}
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
    const {viewport} = useContext(MapContext);
    const [searchQuery, setSearchQuery] = useState<string>('');

    const onResult = useCallback((event: { result: SearchResult }) => {
        setSearchQuery('');
        onSearchResultSelect(Marker.fromSearchResult(event.result));
    }, [onSearchResultSelect]);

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
    zIndex: 900,
    [theme.breakpoints.down('sm')]: {
        width: 'calc(100% - 20px)',
    },
    [theme.breakpoints.up('sm')]: {
        width: 480,
    },
}));

type MapGlProps = InteractiveMapProps & {
    hideMapGeocode?: boolean,
    searchResult?: Marker,
    onSearchResultSelect?: (marker: Marker) => void,
    onSearchResultClear?: () => void,
    handleGeocoderViewportChange?: (mapViewport: MapViewport) => void,
    onSearchResultDrag?:  (marker: Marker, newLatitude: number, newLongitude: number) => void,
}

export const MapGL: React.FC<MapGlProps> = ({
    hideMapGeocode,
    searchResult,
    onSearchResultSelect,
    onSearchResultClear,
    handleGeocoderViewportChange,
    children,
    onSearchResultDrag,
    ...props
}) => {
    const mapReference = useRef<MapRef|null>(null);
    const geocoderContainerReference = useRef<HTMLDivElement|null>(null);

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const onSearchResultSelectMemoized = useCallback((marker: Marker) => onSearchResultSelect && onSearchResultSelect(marker), []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const onSearchResultClearMemoized = useCallback(() => onSearchResultClear && onSearchResultClear(), []);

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
                            onSearchResultClear={onSearchResultClearMemoized}
                            onSearchResultSelect={onSearchResultSelectMemoized}
                            geocoderContainerReference={geocoderContainerReference}
                            mapReference={mapReference}
                        />

                        {
                            searchResult &&
                            <MapMarker
                                marker={searchResult}
                                draggable={true}
                                onDraggedToNewLocation={onSearchResultDrag}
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

type MapWithMarkerProps = MapGlProps&{onMarkerClick?: (marker: Marker) => void}

export const MapWithMarker: React.FC<MapWithMarkerProps> = ({
    children,
    onMarkerClick,
    ...props
}) => {
    const context = useContext(InteractiveMapContext);

    const [mapViewport, setMapViewport] = useState<MapViewport>();
    const handleViewportChange = useCallback(
        (newMapViewport) => setMapViewport({
            ...newMapViewport,
            ...{transitionDuration: 0}
        }),
        []
    );

    useEffect(() => {
        handleViewportChange(context.defaultMapViewport);
    }, [context.defaultMapViewport, handleViewportChange]);

    const markers = useMemo(() => context.map.markersFilteredByCategory(context.selectedMarkerCategories).map(
        (marker: Marker) => (
            <MapMarker
                key={marker.markerId()}
                marker={marker}
                onClick={(marker: Marker) => {
                    onMarkerClick && onMarkerClick(marker);
                    context.openMarkerDrawer(marker);
                }}
                draggable={context.isDraggableMarker(marker)}
                onDraggedToNewLocation={context.moveMarker}
            />
        )
    ), [context, onMarkerClick]);

    return (
        <MapGL
            {...mapViewport}
            {...props}
            searchResult={context.searchResult}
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

export const InteractiveMap: React.FC<MapWithMarkerProps> = ({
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
