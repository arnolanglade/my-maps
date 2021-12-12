import {Map} from "../../map/domain/map";
import {Thumbnail, ThumbnailState} from "../domain/map-gallery";
import HttpClient from "../../../../application/http/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const getMapGallery = async (mapId: string): Promise<Thumbnail[]> => {
    const response = await httpClient.get(`/maps/${mapId}/gallery`);

    return response.data.map((thumbnail: ThumbnailState) => Thumbnail.fromState(thumbnail));
}

export const sendMediaToMapGalleryConfig = (map?: Map): {url: string} => { 
    return { url: `/api/maps/${map?.mapId()}/gallery` } 
}
