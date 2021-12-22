import {GalleryItem} from "../domain/map-gallery";
import {getMapGallery} from "./map-gallery";
import {HttpMock} from "../../../../setupTests";

describe('Map gallery use cases', () => {
    test('should open the map gallery', async () => {
        HttpMock.onGet('/maps/97b64904-c7c7-48c9-8eb7-77ad72b6a380/gallery').reply(200, [
            {
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            },
            {
                url: 'http://localhost/map/photo2.jpeg',
                width: 140,
                height: 500,
            },
        ]);

        const mapGallery = await getMapGallery('97b64904-c7c7-48c9-8eb7-77ad72b6a380');

        expect(mapGallery).toEqual([
            new GalleryItem({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            }),
            new GalleryItem({
                url: 'http://localhost/map/photo2.jpeg',
                width: 140,
                height: 500,
            }),
        ]);
    });
});
