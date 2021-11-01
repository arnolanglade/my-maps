import {Map} from "./map";
import {Marker} from "./marker";

const aMap = (state = {}): Map => Map.fromState({
    ...{
        mapId: 'mapId',
        owner: 'arn0',
        name: 'map name',
        description: 'description',
        cartographersAllowedToEditMap: ['billy'],
        accessibleThroughLink: false,
        tag: 'city',
        markers: [
            {
                markerId: 'markerId',
                mapboxId: 'id',
                icon: 'bar',
                latitude: 47.206724,
                longitude: -1.554783,
                name: 'name',
                address: 'address',
                description: 'marker description',
                link: 'marker link',
                color: '#FFF',
                categories: [
                    {
                        code: 'bar',
                        icon: 'bar',
                    },
                ],
                addedToMap: true,
                hideOnMapAccessibleThroughLink: false
            },
        ]
    },
    ...state
});

describe('Map', () => {
    test('should initialize a map',  () => {
        expect(Map.create()).toEqual(
            new Map({
                mapId: '',
                owner: '',
                name: '',
                description: '',
                cartographersAllowedToEditMap: [],
                accessibleThroughLink: false,
                tag: 'none',
                markers: []
            })
        );
    });

    test('should build a map from state',  () => {
        expect(
            Map.fromState({
                mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            tag: 'city',
            markers: [
                {
                    markerId: 'markerId',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    categories: [
                        {
                            code: 'bar',
                            icon: 'bar',
                        },
                    ],
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
            ]
        })).toEqual(aMap());
    });

    test('should return all cartographers allowed to edit the map without the given cartographer', () => {
        const map = aMap({
            owner: 'arn0',
            cartographersAllowedToEditMap: ['billy', 'laure'],
        });

        expect(map.extractCartographersWithout('laure')).toEqual([
            {
                username: 'billy',
            },
            {
                username: 'arn0',
            }
        ]);
    });

    test('should check if the map is owned by a given cartographer', () => {
        const map = aMap({
            owner: 'arn0',
        });

        expect(map.isOwnedBy('arn0')).toEqual(true);
        expect(map.isOwnedBy('billy')).toEqual(false);
    });

    test('should edit the map name', () => {
        const map = aMap({
            name: 'name',
        });

        expect(map.editName('new map name')).toEqual(aMap({
            name: 'new map name',
        }));
    });

    test('should edit the map name', () => {
        const map = aMap({
            tag: 'none',
        });

        expect(map.editTag('city')).toEqual(aMap({
            tag: 'city',
        }));
    });

    test('should edit the accessibleThroughLink field', () => {
        const map = aMap({
            accessibleThroughLink: false,
        });

        expect(map.editAccessibleThroughLink(true)).toEqual(aMap({
            accessibleThroughLink: true,
        }));
    });

    test('should edit the map description', () => {
        const map = aMap({
            description: 'description',
        });

        expect(map.editDescription('new map description')).toEqual(aMap({
            description: 'new map description',
        }));
    });

    test('should edit the map cartographers allowed to edit map', () => {
        const map = aMap({
            cartographersAllowedToEditMap: [{username: 'billy'}],
        });

        expect(map.editCartographersAllowedToEditMap([{username: 'laure'}])).toEqual(aMap({
            cartographersAllowedToEditMap: ['laure'],
        }));
    });

    test('should move a marker on the map', () => {
        const map = aMap({
            markers: [{markerId: 'markerId', latitude: 67.206724, longitude: -5.554783}],
        });

        expect(
            map.moveMarkerToNewLocation('markerId', 57.206724, -15.554783)
        ).toEqual(aMap({
            markers: [{markerId: 'markerId', latitude: 57.206724, longitude: -15.554783}],
        }));
    });

    test('should get a marker by its id', () => {
        const map = aMap({
            markers: [
                {markerId: 'markerId'},
                {
                    markerId: 'otherMarkerId',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
            ],
        });

        expect(
            map.getMarkerById('otherMarkerId')
        ).toEqual(
            new Marker({
                markerId: 'otherMarkerId',
                mapboxId: 'id',
                icon: 'bar',
                latitude: 47.206724,
                longitude: -1.554783,
                name: 'name',
                address: 'address',
                description: 'marker description',
                link: 'marker link',
                color: '#FFF',
                addedToMap: true,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('should get the last added marker', () => {
        const map = aMap({
            markers: [
                {markerId: 'markerId'},
                {
                    markerId: 'otherMarkerId',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
            ],
        });

        expect(
            map.getLastAddedMarker()
        ).toEqual(
            new Marker({
                markerId: 'otherMarkerId',
                mapboxId: 'id',
                icon: 'bar',
                latitude: 47.206724,
                longitude: -1.554783,
                name: 'name',
                address: 'address',
                description: 'marker description',
                link: 'marker link',
                color: '#FFF',
                addedToMap: true,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('should check if a map is identified by the given id', () => {
        const map = aMap({
            mapId: 'mapId',
        });

        expect(map.isIdentifiedBy('mapId')).toEqual(true);
        expect(map.isIdentifiedBy('id')).toEqual(false);
    });

    test('should refresh map viewport when the map has markers added on it', () => {
        const mapWithMarkers = aMap({
            markers: [
                {
                    markerId: '1',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
                {
                    markerId: '2',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.1573855,
                    longitude: -1.6048395,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
                {
                    markerId: '3',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.212177,
                    longitude: -1.561763,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }
            ],
        });

        expect(mapWithMarkers.refreshViewport({height: 1024, width: 1024})).toEqual({
            longitude: -1.5798112499995307,
            latitude: 47.18478831914181,
            zoom: 12.811092072967885,
            pitch: 0,
            bearing: 0,
            altitude: 1.5,
            width: 1024,
            height: 1024,
        });
    });

    test('should set the zoom level to 10 when the map only have one marker', () => {
        const map = aMap({
            markers: [
                {
                    markerId: 'id',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                },
            ],
        });

        expect(map.refreshViewport({height: 1024, width: 1024}).zoom).toEqual(10);
    });

    test('should center on France if there is no marker in it', () => {
        const map = aMap({
            markers: [],
        });

        expect(map.refreshViewport({height: 1024, width: 1024}).latitude).toEqual(46.2276);
        expect(map.refreshViewport({height: 1024, width: 1024}).longitude).toEqual(2.2137);
        expect(map.refreshViewport({height: 1024, width: 1024}).zoom).toEqual(5);
    });

    test('it turns a map into data to submit', () => {
        const map = aMap({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            tag: 'city'
        });


        expect(map.toDataToSubmit()).toEqual({
            mapId: 'mapId',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            tag: 'city'
        });
    });
});
