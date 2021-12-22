import {Map} from "../../map/domain/map";
import {GalleryItem, GalleryItemState} from "../domain/map-gallery";
import HttpClient from "../../../../application/http/HttpClient";

const httpClient: HttpClient = new HttpClient();

export const getMapGallery = async (mapId: string): Promise<GalleryItem[]> => {
    const response = await httpClient.get(`/maps/${mapId}/gallery`);

    return response.data.map((thumbnail: GalleryItemState) => GalleryItem.fromState(thumbnail));
}

export const sendMediaToMapGalleryConfig = (map?: Map): {url: string} => { 
    return { url: `/api/maps/${map?.mapId()}/gallery` } 
}
