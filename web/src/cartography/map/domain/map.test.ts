import {Map} from "./map";
import {Marker} from "./marker";

describe('Map model', () => {
    test('it creates a map', async () => {
        expect(Map.create()).toEqual(
            new Map({
                mapId: '',
                owner: '',
                name: '',
                description: '',
                cartographersAllowedToEditMap: [],
                accessibleThroughLink: false,
                markers: []
            })
        );
    });

    test('it builds a map from state', async () => {
        expect(
            Map.fromState({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'map name',
                description: 'description',
                cartographersAllowedToEditMap: ['billy'],
                accessibleThroughLink: false,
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
                        addedToMap: true,
                        hideOnMapAccessibleThroughLink: false
                    },
                ]
            })).toEqual(
            new Map({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'map name',
                description: 'description',
                cartographersAllowedToEditMap: ['billy'],
                accessibleThroughLink: false,
                markers: [
                    new Marker({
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
                        addedToMap: true,
                        hideOnMapAccessibleThroughLink: false
                    }),
                ]
            }));
    });

    test('it has properties', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy', 'laure'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }),
            ]
        });

        expect(map.mapId()).toEqual('mapId');
        expect(map.name()).toEqual('map name');
        expect(map.description()).toEqual('map description');
        expect(map.accessibleThroughLink()).toEqual(false);
        expect(map.cartographersAllowedToEditMap()).toEqual([
            {
                username: 'billy',
            },
            {
                username: 'laure',
            }
        ]);
        expect(map.extractCartographersWithout('laure')).toEqual([
            {
                username: 'billy',
            },
            {
                username: 'arn0',
            }
        ]);
        expect(map.isOwnedBy()).toEqual(false);
        expect(map.markers()).toEqual([
            new Marker({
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
                addedToMap: true,
                hideOnMapAccessibleThroughLink: false
            }),
        ]);
    });

    test('it checks if the map is owned by a given cartographer', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy', 'laure'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.isOwnedBy('arn0')).toEqual(true);
        expect(map.isOwnedBy('billy')).toEqual(false);
    });

    test('it edits the map name', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.editName('new map name')).toEqual(new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'new map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        }));
    });

    test('it edits the accessibleThroughLink field', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.editAccessibleThroughLink(true)).toEqual(new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: true,
            markers: []
        }));
    });

    test('it edits the map description', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.editDescription('new map description')).toEqual(new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'new map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        }));
    });

    test('it edits the map cartographers allowed to edit map', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.editCartographersAllowedToEditMap([{username: 'laure'}])).toEqual(new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['laure'],
            accessibleThroughLink: false,
            markers: []
        }));
    });

    test('it edits the map', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.edit(
            'new map name',
            'new description',
            [
                'laure'
            ],
            true
        )).toEqual(new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'new map name',
            description: 'new description',
            cartographersAllowedToEditMap: ['laure'],
            accessibleThroughLink: true,
            markers: []
        }));
    });

    test('it moves a marker on the map', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }),
                new Marker({
                    markerId: 'otherMarkerId',
                    mapboxId: 'id',
                    icon: 'bar',
                    latitude: 67.206724,
                    longitude: -5.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    color: '#FFF',
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }),
            ]
        });

        expect(
            map.moveMarkerToNewLocation('markerId', 57.206724, -15.554783)
        ).toEqual(
            new Map({
                mapId: 'mapId',
                owner: 'arn0',
                name: 'map name',
                description: 'description',
                cartographersAllowedToEditMap: ['billy'],
                accessibleThroughLink: false,
                markers: [
                    new Marker({
                        markerId: 'markerId',
                        mapboxId: 'id',
                        icon: 'bar',
                        latitude: 57.206724,
                        longitude: -15.554783,
                        name: 'name',
                        address: 'address',
                        description: 'marker description',
                        link: 'marker link',
                        color: '#FFF',
                        addedToMap: true,
                        hideOnMapAccessibleThroughLink: false
                    }),
                    new Marker({
                        markerId: 'otherMarkerId',
                        mapboxId: 'id',
                        icon: 'bar',
                        latitude: 67.206724,
                        longitude: -5.554783,
                        name: 'name',
                        address: 'address',
                        description: 'marker description',
                        link: 'marker link',
                        color: '#FFF',
                        addedToMap: true,
                        hideOnMapAccessibleThroughLink: false
                    }),
                ]
            })
        );
    });

    test('it gets a marker by its id', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }),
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
                }),
            ]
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

    test('it gets the last added marker', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                    addedToMap: true,
                    hideOnMapAccessibleThroughLink: false
                }),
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
                }),
            ]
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

    test('it check if a map is identified by the given id', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.isIdentifiedBy('mapId')).toEqual(true);
        expect(map.isIdentifiedBy('id')).toEqual(false);
    });

    test('it refreshes map viewport when the map has markers added on it', async () => {
        const mapWithMarkers = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                }),
                new Marker({
                    markerId: 'id',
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
                }),
                new Marker({
                    markerId: 'id',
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
                })
            ]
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

    test('The zoom level should be 10 is there is only one marker on the map', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [
                new Marker({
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
                }),
            ]
        });

        expect(map.refreshViewport({height: 1024, width: 1024}).zoom).toEqual(10);
    });

    test('The map is centered on France if there is no marker in it', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.refreshViewport({height: 1024, width: 1024}).latitude).toEqual(46.2276);
        expect(map.refreshViewport({height: 1024, width: 1024}).longitude).toEqual(2.2137);
        expect(map.refreshViewport({height: 1024, width: 1024}).zoom).toEqual(5);
    });

    test('it turns a map into data to submit', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: []
        });

        expect(map.toDataToSubmit()).toEqual({
            mapId: 'mapId',
            name: 'map name',
            description: 'map description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
        });
    });
});
