import {getMapList, getMap, getMapGallery, getMapAccessibleThroughLink} from "./map";
import {Map} from "../domain/map";
import {HttpMock} from "../../../../setupTests";

describe('Map use cases', () => {
    test('it gets a map by its id', async () => {
        HttpMock.onGet('/maps/mapId').reply(200,
            {
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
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
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
            })
        );
    });

    test('it gets a map accessible through a link by its id', async () => {
        HttpMock.onGet('/maps/mapId/through-link').reply(200,
            {
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
            }
        );

        const map = await getMapAccessibleThroughLink('mapId');

        expect(map).toEqual(
            new Map({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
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
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
            },
            {
                mapId: 'other mapId',
                owner: 'arn0',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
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
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
            }),
            new Map({
                mapId: 'other mapId',
                owner: 'arn0',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                accessibleThroughLink: false,
                tag: 'none',
                markers: [],
                markerCategories: [],
            }),
        ]);
    });
});
