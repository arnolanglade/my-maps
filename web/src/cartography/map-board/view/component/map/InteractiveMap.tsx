import React, {MouseEvent, useCallback, useContext, useEffect, useMemo, useState,} from "react";
import {FormattedMessage} from "react-intl";
import {MapEvent,} from "react-map-gl";
import {Menu, MenuItem, PopoverPosition} from "@material-ui/core";
import {Map, MapViewport} from "../../../domain/map/map";
import {Marker} from "../../../domain/map/marker";
import {MarkerCategory} from "../../../domain/marker-category/marker-category";
import {MapGL, MapGlProps, MapMarker} from "./MapGL";
import {makeStyles} from "@material-ui/core/styles";
import clsx from "clsx";
import {mobileMarkerDrawerHeight} from "./marker/MarkerDrawer";
import {desktopDrawerWidth} from "../../../../common/Drawer";
import {NotificationBar} from "../../../../../application/notifications";
import {useOpenedMap} from "./InteractiveMapContext";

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
    enableMarkerEdition: () => void,
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => void,
    isMarkerDrawerOpened: () => boolean,
    saveMaker: (marker: Marker) => void,
    deleteMarkerFromTheMap: () => void,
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
    enableMarkerEdition: () => {},
    moveMarker: (marker: Marker, newLatitude: number, newLongitude: number) => {},
    isMarkerDrawerOpened: () => false,
    saveMaker: (marker: Marker) => {},
    deleteMarkerFromTheMap: () => {},
    addAssetToMaker: (selectedAssets: string[]) => {},
    cancelMarkerEdition: () => {},
});

export const InteractiveMapProvider: React.FC<{openedMap: Map}> = ({children, openedMap}) => {
    const {notification, ...openMapHook} = useOpenedMap(openedMap);

    if (!openMapHook.map) {
        return null;
    }

    return (
        <InteractiveMapContext.Provider value={{...openMapHook}}>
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
