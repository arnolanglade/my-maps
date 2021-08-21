import {getMapList, getMap} from "./use-case";
import {Map} from "./domain";

describe('Map use cases', () => {
    test('it gets a map by its id', async () => {
        HttpMock.onGet('/maps/mapId').reply(200,
            {
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
            }
        );

        const map = await getMap('mapId');

        expect(map).toEqual(
            new Map({
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                markers: [],
            })
        );
    });

    test('it gets the cartographer\'s maps', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
            },
            {
                mapId: 'other mapId',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
            },
        ]);

        const maps = await getMapList();

        expect(maps).toEqual([
            new Map({
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                markers: []
            }),
            new Map({
                mapId: 'other mapId',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                markers: []
            }),
        ]);
    });
});
