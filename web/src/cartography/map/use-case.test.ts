import {getMapList, getMap} from "./use-case";
import {Map} from "./domain";

describe('Map use cases', () => {

    test('it get a map by its id', async () => {
        HttpMock.onGet('/maps/mapId').reply(200,
            {
                mapId: 'mapId',
                name: 'name',
                description: 'description',
            }
        );

        const map = await getMap('mapId');

        expect(map).toEqual(
            new Map({
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: [],
                markers: [],
            })
        );
    });

    test('it get the cartographer\'s maps', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: 'mapId',
                name: 'name',
                description: 'description',
            },
            {
                mapId: 'other mapId',
                name: 'other name',
                description: 'other description',
            },
        ]);

        const maps = await getMapList();

        expect(maps).toEqual([
            new Map({
                mapId: 'mapId',
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: [],
                markers: []
            }),
            new Map({
                mapId: 'other mapId',
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: [],
                markers: []
            }),
        ]);
    });

});
