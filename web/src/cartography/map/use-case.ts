import HttpClient from "../../application/HttpClient";
import {MapClass, Map, MarkerClass} from "./domain";

const httpClient: HttpClient = new HttpClient();

export const getMap = async (mapId: string): Promise<MapClass> => {
    const response = await httpClient.get(`/maps/${mapId}`);

    return MapClass.fromState(response.data);
}

export const getMapList = async (): Promise<MapClass[]> => {
    const response = await httpClient.get(`/maps`);

    return response.data.map((map: Map) => MapClass.fromState(map));
}

export const createNewMap = async (name: string, description: string): Promise<MapClass> => {
    const response = await httpClient.post(`/maps`, {
        name,
        description,
    });

    return MapClass.fromState(response.data);
}

export const editMap = async (mapId: string, name: string, description: string): Promise<void> => {
    await httpClient.post(`/maps/edit-map`, {
        mapId,
        name,
        description
    });
}

export const addMarkerToMap = async (mapId: string, marker: MarkerClass): Promise<MapClass> => {
    const response = await httpClient.post(`/maps/add-markers`, {
        mapId,
        ...marker.toDataToSubmit(),
    });

    return MapClass.fromState(response.data);
}

export const editMarkerOnMap = async (mapId: string, marker: MarkerClass): Promise<MapClass> => {
    const response = await httpClient.post(`/maps/edit-markers`, {
        mapId,
        ...marker.toDataToSubmit(),
    });

    return MapClass.fromState(response.data);
}

export const deleteMarkerFromMap = async (mapId: string, marker: MarkerClass): Promise<MapClass> => {
    const response = await httpClient.delete(`/maps/${mapId}/markers/${marker.markerId()}`);

    return MapClass.fromState(response.data);
}

