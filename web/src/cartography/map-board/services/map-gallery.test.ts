import {openMapGallery, openMapGalleryToAssociateAssetsToMarker} from "./map-gallery";
import {HttpMock} from "../../../setupTests";
import {
    aMapGallery,
    aMapGalleryResponse, aMapGalleryWithMarkerGallery,
    aMapGalleryWithMarkerGalleryResponse
} from "../domain/map-gallery/map-gallery-test";

describe('Map gallery service', () => {
    test('should open the map gallery', async () => {
        HttpMock.onGet('/maps/97b64904-c7c7-48c9-8eb7-77ad72b6a380/gallery')
            .reply(200, aMapGalleryResponse());

        const mapGallery = await openMapGallery('97b64904-c7c7-48c9-8eb7-77ad72b6a380');

        expect(mapGallery).toEqual(aMapGallery());
    });

    test('should open the map gallery to associate assets to marker', async () => {
        HttpMock.onGet('/maps/97b64904-c7c7-48c9-8eb7-77ad72b6a380/markers/d75ad4a9-8ec6-4dbb-a992-64607bf62522/gallery')
            .reply(200, aMapGalleryWithMarkerGalleryResponse());

        const mapGallery = await openMapGalleryToAssociateAssetsToMarker(
            '97b64904-c7c7-48c9-8eb7-77ad72b6a380',
            'd75ad4a9-8ec6-4dbb-a992-64607bf62522'
        );

        expect(mapGallery).toEqual(aMapGalleryWithMarkerGallery());
    });
});
