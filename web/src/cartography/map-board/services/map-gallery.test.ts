import {MapGallery} from "../domain/map-gallery/map-gallery";
import {getMapGallery} from "./map-gallery";
import {HttpMock} from "../../../setupTests";

describe('Map gallery use cases', () => {
    test('should open the map gallery', async () => {
        HttpMock.onGet('/maps/97b64904-c7c7-48c9-8eb7-77ad72b6a380/gallery').reply(200, {
            name: 'map name',
            assets: [
                {
                    thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                    preview: 'http://localhost/map/preview/photo.jpeg',
                    width: 100,
                    height: 200,
                }
            ]
        });

        const mapGallery = await getMapGallery('97b64904-c7c7-48c9-8eb7-77ad72b6a380');

        expect(mapGallery).toEqual(new MapGallery({
            name: 'map name',
            assets: [
                {
                    thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                    preview: 'http://localhost/map/preview/photo.jpeg',
                    width: 100,
                    height: 200,
                }
            ]
        }));
    });
});
