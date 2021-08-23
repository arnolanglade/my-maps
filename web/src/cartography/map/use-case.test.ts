import {getMapList, getMap} from "./use-case";
import {Map} from "./domain";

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
                owner: {username: 'arn0'},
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
                owner: {username: 'arn0'},
                name: 'name',
                description: 'description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: false,
                markers: []
            }),
            new Map({
                mapId: 'other mapId',
                owner: {username: 'arn0'},
                name: 'other name',
                description: 'other description',
                cartographersAllowedToEditMap: ['Pepito'],
                sharedWithYou: true,
                markers: []
            }),
        ]);
    });
});
