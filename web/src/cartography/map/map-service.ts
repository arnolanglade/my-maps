import HttpClient from "../../application/HttpClient";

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
    markerId: string,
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
    markers: Marker[]
};

export const getMap = async (mapId: string): Promise<Map> => {
    const response = await httpClient.get(`/maps/${mapId}`);

    return response.data;
}

export const getMapList = async (): Promise<Map[]> => {
    const response = await httpClient.get(`/maps`);

    return response.data;
}

export const createNewMap = async (name: string) => {
    await httpClient.post(`/maps`, {
        name,
    });
}

export const renameMap = async (mapId: string, name: string): Promise<void> => {
    await httpClient.post(`/maps/rename-map`, {
        mapId,
        newMapName: name,
    });
}

export const addMarkerToMap = async (map: Map, marker: Marker): Promise<Map> => {
    const response = await httpClient.post(`/maps/add-markers`, {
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
    const iconSet = [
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
        'bank-JP',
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
        'castle-JP',
        'cemetery',
        'cemetery-JP',
        'charging-station',
        'cinema',
        'circle',
        'circle-stroked',
        'city',
        'clothing-store',
        'college',
        'college-JP',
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
        'fire-station-JP',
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
        'hospital-JP',
        'ice-cream',
        'industry',
        'information',
        'jewelry-store',
        'karaoke',
        'landmark',
        'landmark-JP',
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
        'police-JP',
        'post',
        'post-JP',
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
        'school-JP',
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

    return extractCategoriesFromSearchResult(searchResult)
        .filter((category) => iconSet.includes(category))
        .shift() || 'marker';
}

export const createMarkerFromSearchResult = (searchResult: SearchResult) => {
    return {
        markerId: searchResult.id,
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