import HttpClient from "../../application/HttpClient";
import {LngLatBounds} from "mapbox-gl";
import {WebMercatorViewport} from "react-map-gl";
import {WebMercatorViewportOptions} from "viewport-mercator-project";

const httpClient: HttpClient = new HttpClient();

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

export type Marker = {
    markerId?: string,
    mapboxId: string,
    icon: string,
    latitude: number,
    longitude: number,
    name: string
    address: string
    color: string,
    categories?: string[],
    addedToMap: boolean,
};

export type Map = {
    mapId: string,
    name: string,
    description: string,
    markers: Marker[]
};

export const iconSet = [
    'aerialway',
    'airfield',
    'airport',
    'alcohol-shop',
    'american-football',
    'amusement-park',
    'aquarium',
    'art-gallery',
    'attraction',
    'bakery',
    'bank',
    'bar',
    'barrier',
    'baseball',
    'basketball',
    'bbq',
    'beach',
    'beer',
    'bicycle',
    'bicycle-share',
    'blood-bank',
    'bowling-alley',
    'bridge',
    'building',
    'building-alt1',
    'bus',
    'cafe',
    'campsite',
    'car',
    'car-rental',
    'car-repair',
    'casino',
    'castle',
    'cemetery',
    'charging-station',
    'cinema',
    'circle',
    'circle-stroked',
    'city',
    'clothing-store',
    'college',
    'commercial',
    'communications-tower',
    'confectionery',
    'convenience',
    'cricket',
    'cross',
    'dam',
    'danger',
    'defibrillator',
    'dentist',
    'doctor',
    'dog-park',
    'drinking-water',
    'embassy',
    'emergency-phone',
    'entrance',
    'entrance-alt1',
    'farm',
    'fast-food',
    'fence',
    'ferry',
    'fire-station',
    'fitness-centre',
    'florist',
    'fuel',
    'furniture',
    'gaming',
    'garden',
    'garden-centre',
    'gift',
    'globe',
    'golf',
    'grocery',
    'hairdresser',
    'harbor',
    'hardware',
    'heart',
    'heliport',
    'home',
    'horse-riding',
    'hospital',
    'ice-cream',
    'industry',
    'information',
    'jewelry-store',
    'karaoke',
    'landmark',
    'landuse',
    'laundry',
    'library',
    'lighthouse',
    'lodging',
    'logging',
    'marker',
    'marker-stroked',
    'mobile-phone',
    'monument',
    'mountain',
    'museum',
    'music',
    'natural',
    'optician',
    'paint',
    'park',
    'park-alt1',
    'parking',
    'parking-garage',
    'pharmacy',
    'picnic-site',
    'pitch',
    'place-of-worship',
    'playground',
    'police',
    'post',
    'prison',
    'rail',
    'rail-light',
    'rail-metro',
    'ranger-station',
    'recycling',
    'religious-buddhist',
    'religious-christian',
    'religious-jewish',
    'religious-muslim',
    'religious-shinto',
    'residential-community',
    'restaurant',
    'restaurant-noodle',
    'restaurant-pizza',
    'restaurant-seafood',
    'roadblock',
    'rocket',
    'school',
    'scooter',
    'shelter',
    'shoe',
    'shop',
    'skateboard',
    'skiing',
    'slaughterhouse',
    'slipway',
    'snowmobile',
    'soccer',
    'square',
    'square-stroked',
    'stadium',
    'star',
    'star-stroked',
    'suitcase',
    'sushi',
    'swimming',
    'table-tennis',
    'teahouse',
    'telephone',
    'tennis',
    'theatre',
    'toilet',
    'town',
    'town-hall',
    'triangle',
    'triangle-stroked',
    'veterinary',
    'viewpoint',
    'village',
    'volcano',
    'warehouse',
    'waste-basket',
    'watch',
    'water',
    'waterfall',
    'watermill',
    'wetland',
    'wheelchair',
    'windmill',
    'zoo',
];

export const getMap = async (mapId: string): Promise<Map> => {
    const response = await httpClient.get(`/maps/${mapId}`);

    return response.data;
}

export const getMapList = async (): Promise<Map[]> => {
    const response = await httpClient.get(`/maps`);

    return response.data;
}

export const createNewMap = async (name: string, description: string) => {
    await httpClient.post(`/maps`, {
        name,
        description,
    });
}

export const renameMap = async (mapId: string, name: string, description: string): Promise<void> => {
    await httpClient.post(`/maps/rename-map`, {
        mapId,
        name,
        description
    });
}

export const addMarkerToMap = async (map: Map, marker: Marker): Promise<Map> => {
    const response = await httpClient.post(`/maps/add-markers`, {
        mapId: map.mapId,
        ...marker,
    });

    return response.data;
}

export const editMarkerOnMap = async (map: Map, marker: Marker): Promise<Map> => {
    const response = await httpClient.post(`/maps/edit-markers`, {
        mapId: map.mapId,
        ...marker,
    });

    return response.data;
}

export const deleteMarkerFromMap = async (map: Map, marker: Marker): Promise<Map> => {
    const response = await httpClient.delete(`/maps/${map.mapId}/markers/${marker.markerId}`);

    return response.data;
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

export const extractIconFromSearchResult = (searchResult: SearchResult): string => {
    return extractCategoriesFromSearchResult(searchResult)
        .filter((category: string) => iconSet.includes(category))
        .shift() || 'marker';
}

export const extractIconFromCategories = (categories: string[]): string => {
    return categories.filter((category: string) => iconSet.includes(category))
        .shift() || 'marker';
}

export const createMarkerFromSearchResult = (searchResult: SearchResult): Marker => {
    return {
        mapboxId: searchResult.id,
        latitude: searchResult.center[1],
        longitude: searchResult.center[0],
        icon: extractIconFromSearchResult(searchResult),
        name: searchResult.text,
        address: searchResult.place_name,
        color: '#f34b21',
        categories: extractCategoriesFromSearchResult(searchResult),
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
        zoom: 1 === numberOfMarker ? 10 :viewport.zoom,
        pitch: viewport.pitch,
        bearing: viewport.bearing,
        altitude: viewport.altitude,
        width: viewport.width,
        height: viewport.height,
    };
}
