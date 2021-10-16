import {getMapList, getMap, getMapGallery} from "./map";
import {Map} from "../domain/map";
import {Thumbnail} from "../domain/map-gallery";

describe('Map use cases', () => {
    test('it gets a map by its id', async () => {
        HttpMock.onGet('/maps/mapId').reply(200,
            {
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: false,
            }
        );

        const map = await getMap('mapId');

        expect(map).toEqual(
            new Map({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: false,
                markers: [],
            })
        );
    });

    test('it gets the cartographer\'s maps', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: 'mapId',
                name: 'name',
                owner: 'arn0',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: false,
            },
            {
                mapId: 'other mapId',
                owner: 'arn0',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: true,
            },
        ]);

        const maps = await getMapList();

        expect(maps).toEqual([
            new Map({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: false,
                markers: []
            }),
            new Map({
                mapId: 'other mapId',
                owner: 'arn0',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: true,
                markers: []
            }),
        ]);
    });


    test('it opens the map gallery', async () => {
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
            new Thumbnail({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            }),
            new Thumbnail({
                url: 'http://localhost/map/photo2.jpeg',
                width: 140,
                height: 500,
            }),
        ]);
    });
});
