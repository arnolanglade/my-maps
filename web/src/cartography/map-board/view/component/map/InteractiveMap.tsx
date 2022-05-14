import React, {MouseEvent, useCallback, useContext, useEffect, useMemo, useState,} from "react";
import {FormattedMessage, useIntl} from "react-intl";
import {MapEvent,} from "react-map-gl";
import {Menu, MenuItem, PopoverPosition} from "@material-ui/core";
import {Map, MapViewport} from "../../../domain/map/map";
import {Marker} from "../../../domain/map/marker";
import * as usecase from "../../../services/map";
import {MarkerCategory} from "../../../domain/marker-category/marker-category";
import {askForAllCategories} from "../../../services/marker-category";
import {MapGL, MapGlProps, MapMarker} from "./MapGL";
import {associateAssetsToMarker} from "../../../services/map";
import {makeStyles} from "@material-ui/core/styles";
import clsx from "clsx";
import {mobileMarkerDrawerHeight} from "./MarkerDrawer";
import {desktopDrawerWidth} from "../../../../common/Drawer";
import {NotificationBar, useNotification} from "../../../../../application/notifications";

type Icon = {
    color: string,
    icon: string,
}

export const useOpenedMap = (openedMap: Map) => {
    const {notification, sendErrorNotification, sendSuccessNotification} = useNotification();
    const [map, setMap] = useState<Map>(openedMap);
    const [openedMarker, setOpenedMarker] = useState<Marker>();
    const [isMarkerEditionModeEnabled, setIsMarkerEditionModeEnabled] = useState<boolean>(false);
    const [searchResult, setSearchResult] = useState<Marker>();
    const [defaultMapViewport, setDefaultMapViewport] = useState<MapViewport>({width: 1, height: 1});
    const [selectedMarkerCategories, setSelectedMarkerCategories] = React.useState<string[]>([]);
    const [isMarkerCategoriesDrawerOpened, setMarkerCategoriesDrawerState] = React.useState<boolean>(false);
    const [markerCategories, setMarkerCategories] = useState<MarkerCategory[]>([]);

    const refreshMap = (map: Map, marker: Marker) => {
        setMap(map);
        setSelectedMarkerCategories(map.markerCategories()
            .filter((categoryCode: string) => selectedMarkerCategories.includes(categoryCode) || marker.categories().includes(categoryCode)));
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
    const editMarker = (key: string, value: string|MarkerCategory[]|boolean) => {
        setOpenedMarker(openedMarker?.editMarker(key, value));
    };
    const moveMarker = (marker: Marker, newLatitude: number, newLongitude: number) => {
        setSearchResult(searchResult?.move(newLatitude, newLongitude))
        setOpenedMarker(marker.move(newLatitude, newLongitude));
        setMap(map.moveMarkerToNewLocation(marker.markerId(), newLatitude, newLongitude));
    };
    const isDraggableMarker = (marker: Marker): boolean => {
        return marker.isIdentifiedBy(openedMarker?.markerId()) && isMarkerEditionModeEnabled;
    }
    const addMarkerManually = (marker: Marker) => {
        setOpenedMarker(marker);
        enableMarkerEdition();
        setMap(map.addMarker(marker));
    };
    const openSearchResultDrawer = (marker: Marker) => {
        displaySearchResultMarker(marker);
        setOpenedMarker(marker);
        enableMarkerEdition();
    };
    const getMarkerIcon = (marker: Marker): Icon => {
        for(const categoryCode in marker.categories()){
            const markerCategory = markerCategories.filter((category: MarkerCategory) => category.code === marker.categories()[categoryCode] && category.icon !== '').shift();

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
    const getMarkerCategoryByCode = (categoryCode: string): MarkerCategory|undefined => {
        return markerCategories.filter((category: MarkerCategory) => category.code === categoryCode).shift();
    };
    const toggleSelectedMarkerCategories = (markerCategories: string[]) => setSelectedMarkerCategories(markerCategories);
    const openSelectedMarkerCategoriesDrawer = () => {
        setMarkerCategoriesDrawerState(true);
        closeMarkerDrawer();
    };
    const closeSelectedMarkerCategoriesDrawer = () => setMarkerCategoriesDrawerState(false);

    const enableMarkerEdition = () => setIsMarkerEditionModeEnabled(true);
    const cancelMarkerEdition = () => {
        openedMarker?.isAddedToTheMap() ? disableMarkerEdition() : closeMarkerDrawer();
    };

    const addMarkerToTheMap = async (marker: Marker) => {
        try {
            const newMap = await usecase.addMarkerToMap(map.mapId(), marker);
            refreshMap(newMap, marker);
            openMarkerDrawer(newMap.getLastAddedMarker());
            sendSuccessNotification('cartography.markerHasBeenAddedToMap');
        } catch (e) {
            sendErrorNotification('formSubmissionError');
        }
    }

    const editMarkerOnTheMap = async (marker: Marker) => {
        try {
            const newMap = await usecase.editMarkerOnMap(map.mapId(), marker);
            refreshMap(newMap, marker);
            openMarkerDrawer(newMap.getMarkerById(marker.markerId()));
            sendSuccessNotification('cartography.markerHasBeenEdited');
        } catch (e) {
            sendErrorNotification('formSubmissionError');
        }
    }

    const deleteMarkerFromTheMap = async () => {
        if (!openedMarker) return;
        try {
            const newMap = await usecase.deleteMarkerFromMap(map.mapId(), openedMarker);
            refreshMap(newMap, openedMarker);
            closeMarkerDrawer();
            sendSuccessNotification('cartography.markerHasBeenDeletedFromMap');
        } catch (e) {
            sendErrorNotification('formSubmissionError');
        }
    }

    const addAssetToMaker = async (selectedAssets: string[]) => {
        if (!openedMarker) return;
        try {
            const map = await associateAssetsToMarker(mapId, openedMarker.markerId(), selectedAssets);
            setMap(map);
            setOpenedMarker(map.getMarkerById(openedMarker.markerId()));
            sendSuccessNotification('cartography.assetAssociatedToMarker');
        } catch (error) {
            sendErrorNotification('formSubmissionError');
        }
    }

    const mapId = openedMap.mapId();
    useEffect(() => {
        setDefaultMapViewport(openedMap.refreshViewport({width: window.innerWidth, height: window.innerHeight}));
        setMap(openedMap);
        setSelectedMarkerCategories(openedMap.markerCategories());
        closeMarkerDrawer();
    }, [openedMap, mapId, closeMarkerDrawer]);

    useEffect(() => {
        (async (): Promise<void> => {
            const markerCategories = await askForAllCategories();
            setMarkerCategories(markerCategories);
        })();
    }, []);

    return {
        map,
        markerCategories,
        selectedMarkerCategories,
        isMarkerCategoriesDrawerOpened,
        openedMarker,
        searchResult,
        defaultMapViewport,
        isMarkerEditionModeEnabled,
        notification,
        toggleSelectedMarkerCategories,
        openSelectedMarkerCategoriesDrawer,
        closeSelectedMarkerCategoriesDrawer,
        addMarkerManually,
        openMarkerDrawer,
        isDraggableMarker,
        closeMarkerDrawer,
        openSearchResultDrawer,
        getMarkerIcon, // todo
        getMarkerCategoryByCode, // todo
        enableMarkerEdition,
        disableMarkerEdition,
        moveMarker, // todo
        isMarkerDrawerOpened,
        addMarkerToTheMap,
        editMarkerOnTheMap,
        deleteMarkerFromTheMap,
        editMarker,
        addAssetToMaker,
        cancelMarkerEdition,
    }
}

export const InteractiveMapContext = React.createContext<{
    map: Map,
    markerCategories: MarkerCategory[],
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
    getMarkerCategoryByCode: (categoryCode: string) => MarkerCategory|undefined,
    enableMarkerEdition: () => void,
    disableMarkerEdition: () => void,
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => void,
    isMarkerDrawerOpened: () => boolean,
    addMarkerToTheMap: (marker: Marker) => void,
    editMarkerOnTheMap: (marker: Marker) => void,
    deleteMarkerFromTheMap: () => void,
    editMarker: (key: string, value: string|MarkerCategory[]|boolean) => void,
    addAssetToMaker: (selectedAssets: string[]) => void,
    cancelMarkerEdition: () => void,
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
    getMarkerCategoryByCode: (categoryCode: string) => undefined,
    enableMarkerEdition: () => {},
    disableMarkerEdition: () => {},
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => {},
    isMarkerDrawerOpened: () => false,
    addMarkerToTheMap: (marker: Marker) => false,
    editMarkerOnTheMap: (marker: Marker) => false,
    deleteMarkerFromTheMap: () => false,
    editMarker: (key: string, value: string|MarkerCategory[]|boolean) => {},
    addAssetToMaker: (selectedAssets: string[]) => {},
    cancelMarkerEdition: () => {},
});

export const InteractiveMapProvider: React.FC<{openedMap: Map}> = ({children, openedMap}) => {
    const {
        map,
        markerCategories,
        selectedMarkerCategories,
        isMarkerCategoriesDrawerOpened,
        openedMarker,
        searchResult,
        defaultMapViewport,
        isMarkerEditionModeEnabled,
        notification,
        toggleSelectedMarkerCategories,
        openSelectedMarkerCategoriesDrawer,
        closeSelectedMarkerCategoriesDrawer,
        addMarkerManually,
        openMarkerDrawer,
        isDraggableMarker,
        closeMarkerDrawer,
        openSearchResultDrawer,
        getMarkerIcon,
        getMarkerCategoryByCode,
        enableMarkerEdition,
        disableMarkerEdition,
        moveMarker,
        isMarkerDrawerOpened,
        addMarkerToTheMap,
        editMarkerOnTheMap,
        deleteMarkerFromTheMap,
        editMarker,
        addAssetToMaker,
        cancelMarkerEdition,
    } = useOpenedMap(openedMap);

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
            toggleSelectedMarkerCategories,
            openSelectedMarkerCategoriesDrawer,
            closeSelectedMarkerCategoriesDrawer,
            addMarkerManually,
            openMarkerDrawer,
            isDraggableMarker,
            closeMarkerDrawer,
            openSearchResultDrawer,
            getMarkerIcon,
            getMarkerCategoryByCode,
            enableMarkerEdition,
            disableMarkerEdition,
            moveMarker,
            isMarkerDrawerOpened,
            addMarkerToTheMap,
            editMarkerOnTheMap,
            deleteMarkerFromTheMap,
            editMarker,
            addAssetToMaker,
            cancelMarkerEdition,
        }}>
            {children}
            <NotificationBar notification={notification}  />
        </InteractiveMapContext.Provider>
    );
};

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

const useStyles = makeStyles((theme) => ({
    content: {
        flexGrow: 1,
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        height: '100%',
        [theme.breakpoints.up('sm')]: {
            marginLeft: 0,
        },
        [theme.breakpoints.down('sm')]: {
            marginBottom: 0,
        }
    },
    contentShift: {
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        [theme.breakpoints.up('sm')]: {
            marginLeft: desktopDrawerWidth,
        },
        [theme.breakpoints.down('sm')]: {
            height: `calc(100% - ${mobileMarkerDrawerHeight}px)`,
            marginBottom: mobileMarkerDrawerHeight,
        }
    },
}));

type MapWithMarkerProps = MapGlProps&{onMarkerClick?: (marker: Marker) => void}

export const MapWithMarker: React.FC<MapWithMarkerProps> = ({
    children,
    onMarkerClick,
    ...props
}) => {
    const context = useContext(InteractiveMapContext);
    const classes = useStyles();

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
        <main className={clsx(classes.content, {[classes.contentShift]: context.isMarkerDrawerOpened() || context.isMarkerCategoriesDrawerOpened})}>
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
        </main>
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
