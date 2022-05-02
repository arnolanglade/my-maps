import {MapGallery} from "../domain/map-gallery/map-gallery";
import HttpClient from "../../../application/http/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const getMapGallery = async (mapId: string): Promise<MapGallery> => {
    const response = await httpClient.get(`/maps/${mapId}/gallery`);

    return new MapGallery(response.data);
}

export const sendAssetsToMapGalleryConfig = (mapId: string): {url: string} => {
    return { url: `/api/maps/${mapId}/gallery` }
}
