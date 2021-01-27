import HttpClient from "../../application/HttpClient";
import {Category, Map, Marker} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getMap = async (mapId: string): Promise<Map> => {
    const response = await httpClient.get(`/maps/${mapId}`);

    return response.data;
}

export const getMapList = async (): Promise<Map[]> => {
    const response = await httpClient.get(`/maps`);

    return response.data;
}

export const createNewMap = async (name: string, description: string): Promise<Map> => {
    const response = await httpClient.post(`/maps`, {
        name,
        description,
    });

    return response.data;
}

export const editMap = async (mapId: string, name: string, description: string): Promise<void> => {
    await httpClient.post(`/maps/edit-map`, {
        mapId,
        name,
        description
    });
}

export const addMarkerToMap = async (map: Map, marker: Marker): Promise<Map> => {
    const categories = marker.categories?.map((category: Category) => category.code)

    const response = await httpClient.post(`/maps/add-markers`, {
        mapId: map.mapId,
        ...marker,
        ...{categories: categories}
    });

    return response.data;
}

export const editMarkerOnMap = async (map: Map, marker: Marker): Promise<Map> => {
    const categories = marker.categories?.map((category: Category) => category.code)

    const response = await httpClient.post(`/maps/edit-markers`, {
        mapId: map.mapId,
        ...marker,
        ...{categories: categories}
    });

    return response.data;
}

export const deleteMarkerFromMap = async (map: Map, marker: Marker): Promise<Map> => {
    const response = await httpClient.delete(`/maps/${map.mapId}/markers/${marker.markerId}`);

    return response.data;
}

export const askForAllCategories = async (): Promise<Category[]> => {
    const response = await httpClient.get(`/categories`);

    return response.data;
}
