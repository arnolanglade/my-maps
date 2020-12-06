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
    placeName: string
    placeAddress: string
    placeCategories?: string[],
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

export const addMarkerToMap = async (map: Map, marker: Marker): Promise<Map> => {
    await httpClient.post(`/maps/add-markers`, {
        mapId: map.mapId,
        ...marker,
    });

    marker.addedToMap = true;
    map.markers.push(marker)

    return map;
}

export const deleteMarkerFromMap = async (map: Map, marker: Marker): Promise<Map> => {
    await httpClient.delete(`/maps/${map.mapId}/markers/${marker.markerId}`);

    map.markers = map.markers.filter((addedMarker: Marker) => addedMarker.markerId !== marker.markerId);

    return map;
}
