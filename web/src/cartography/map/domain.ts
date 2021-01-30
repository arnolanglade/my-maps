import {WebMercatorViewportOptions} from "viewport-mercator-project";
import {LngLatBounds} from "mapbox-gl";
import {WebMercatorViewport} from "react-map-gl";
import {iconSet} from "../component";

export type SearchResult = {
    center: number[],
    id: string,
    place_type: string,
    text: string,
    place_name: string,
    properties: {
        address?: string,
        category?: string,
        maki?: string
        wikidata?: string
    }
}

export type MapViewport = WebMercatorViewportOptions

export type Map = {
    mapId: string,
    name: string,
    description: string,
    markers: Marker[]
}

export type Marker = {
    markerId?: string,
    mapboxId: string,
    icon: string,
    latitude: number,
    longitude: number,
    name: string
    address: string
    color: string,
    categories?: MarkerCategory[],
    addedToMap: boolean,
}

export type MarkerCategory = {
    code: string,
    icon: string,
}

export const extractCategoriesFromSearchResult = (searchResult: SearchResult): string[] => {
    let categories = searchResult.properties.category?.split(',')
        .map(category => category.trim()) || [];

    if (!searchResult.properties.maki) {
        return categories
    }

    categories = categories.filter((category: string) => category !== searchResult.properties.maki)

    if (!categories.includes(searchResult.properties.maki)) {
        categories.unshift(searchResult.properties.maki);
    }

    return categories;
}

export const createMarkerFromSearchResult = (searchResult: SearchResult): Marker => {
    return {
        mapboxId: searchResult.id,
        latitude: searchResult.center[1],
        longitude: searchResult.center[0],
        icon: iconSet.matchFirstIconCode(extractCategoriesFromSearchResult(searchResult)),
        name: searchResult.text,
        address: searchResult.place_name,
        color: '#f34b21',
        categories: extractCategoriesFromSearchResult(searchResult).map((categoryCode: string): MarkerCategory => {
            return {
                code: categoryCode,
                icon: categoryCode
            }
        }),
        addedToMap: false
    }
}

export const createMarkerFromLocation = (latitude: number, longitude: number): Marker => {
    return {
        mapboxId: '',
        latitude: latitude,
        longitude: longitude,
        icon: 'marker',
        name: '',
        address: '',
        color: '#f34b21',
        categories: [],
        addedToMap: false
    }
}

export const refreshMapViewportFromMap = (
    mapViewPort: WebMercatorViewportOptions,
    map: Map
) => {
    const numberOfMarker = map.markers.length;
    if (0 === numberOfMarker) {
        return {
            ...mapViewPort,
            ...{
                latitude: 46.2276,
                longitude: 2.2137,
                zoom: 5
            }
        }
    }

    const firstMarker = map.markers[0];
    const bounds = map.markers.reduce(
        (bounds: LngLatBounds, marker: Marker) => bounds.extend([marker.longitude, marker.latitude]),
        new LngLatBounds(
            [firstMarker.longitude, firstMarker.latitude],
            [firstMarker.longitude, firstMarker.latitude]
        )
    );

    const viewport = new WebMercatorViewport(mapViewPort)
        .fitBounds(
            [[bounds.getWest(), bounds.getSouth()], [bounds.getEast(), bounds.getNorth()]],
            {
                padding: 100,
            }
        );

    return {
        longitude: viewport.longitude,
        latitude: viewport.latitude,
        zoom: 1 === numberOfMarker ? 10 : viewport.zoom,
        pitch: viewport.pitch,
        bearing: viewport.bearing,
        altitude: viewport.altitude,
        width: viewport.width,
        height: viewport.height,
    };
}

export class MapClass {
    private state: {
        mapId: string,
        name: string,
        description: string,
        markers: MarkerClass[]
    };

    constructor(state: {
        mapId: string,
        name: string,
        description: string,
        markers: [
            {
                markerId?: string,
                mapboxId: string,
                icon: string,
                latitude: number,
                longitude: number,
                name: string
                address: string
                color: string,
                categories?: MarkerCategory[],
                addedToMap: boolean,
            }
        ]
    }) {
        const markers = state.markers.map((marker): MarkerClass => new MarkerClass(marker))

        this.state = {
            ...state,
            ...{markers: markers}
        };
    }
}

export class MarkerClass {
    private state: {
        markerId?: string,
        mapboxId: string,
        icon: string,
        latitude: number,
        longitude: number,
        name: string
        address: string
        color: string,
        categories?: MarkerCategory[],
        addedToMap: boolean,
    };

    constructor(
        state: {
            markerId?: string,
            mapboxId: string,
            icon: string,
            latitude: number,
            longitude: number,
            name: string
            address: string
            color: string,
            categories?: MarkerCategory[],
            addedToMap: boolean,
        }
    ) {
        this.state = state;
    }

    public static fromSearchResult(searchResult: SearchResult): MarkerClass {
        return new MarkerClass({
            mapboxId: searchResult.id,
            latitude: searchResult.center[1],
            longitude: searchResult.center[0],
            icon: iconSet.matchFirstIconCode(extractCategoriesFromSearchResult(searchResult)),
            name: searchResult.text,
            address: searchResult.place_name,
            color: '#f34b21',
            categories: extractCategoriesFromSearchResult(searchResult).map((categoryCode: string): MarkerCategory => {
                return {
                    code: categoryCode,
                    icon: categoryCode
                }
            }),
            addedToMap: false
        });
    }

    public static fromLocation(latitude: number, longitude: number): MarkerClass {
        return new MarkerClass({
            mapboxId: '',
            latitude: latitude,
            longitude: longitude,
            icon: 'marker',
            name: '',
            address: '',
            color: '#f34b21',
            categories: [],
            addedToMap: false
        });
    }

    public edit(name: string, categories: MarkerCategory[]): MarkerClass {
        return new MarkerClass({
            ...this.state,
            ...{name, categories},
        });
    }
}