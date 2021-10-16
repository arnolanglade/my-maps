import {
    Map,
    Marker,
    SearchResultProperties,
    Thumbnail,
} from "./map";
import {LngLat, LngLatBounds} from "mapbox-gl";
import {Category} from "../../admin/markerCategory/domain";

describe('SearchResultProperties model', () => {
    test('it extracts categories from search result', async () => {
        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, historic site'
        }).extractMarkerCategory()).toEqual([
            {
                code: 'cat1',
                icon: '',
            },
            {
                code: 'cat2',
                icon: '',
            },
            {
                code: 'cat3',
                icon: '',
            },
            {
                code: 'historic-site',
                icon: '',
            },
        ]);
    });

    test('it extracts categories from unset categories', async () => {
        expect(new SearchResultProperties({}).extractMarkerCategory()).toEqual([]);
    });

    test('it adds the maki icon to categories if it does not match the first category', async () => {
        expect(new SearchResultProperties({
            category: 'bar, cat2, cat3',
            maki: 'beer'
        }).extractMarkerCategory()).toEqual([
            {
                code: 'beer',
                icon: 'beer',
            },
            {
                code: 'bar',
                icon: 'bar',
            },
            {
                code: 'cat2',
                icon: '',
            },
            {
                code: 'cat3',
                icon: '',
            },
        ]);
    });

    test('it moves the category to the beginning of the category list the maki icon that matches it', async () => {
        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, beer',
            maki: 'beer'
        }).extractMarkerCategory()).toEqual([
            {
                code: 'beer',
                icon: 'beer',
            },
            {
                code: 'cat1',
                icon: '',
            },
            {
                code: 'cat2',
                icon: '',
            },
            {
                code: 'cat3',
                icon: '',
            },
        ]);
    });

    test('it extracts the icon', async () => {
        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, beer',
        }).extractIcon()).toEqual('beer');

        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, beer',
            maki: 'restaurant'
        }).extractIcon()).toEqual('restaurant');

        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3',
        }).extractIcon()).toEqual('marker');
    });
});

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

    test('it build a map from state', async () => {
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

    test('it edits the "accessibleThroughLink" field', async () => {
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

    test('it move a marker on the map', async () => {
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

describe('Marker model', () => {
    test('it builds a marker from a search result', async () => {
        expect(
            Marker.fromSearchResult({
                center: [23.4321, 34.5423],
                id: 'id',
                place_type: 'place_type',
                text: 'text',
                place_name: 'place_name',
                properties: {
                    maki: 'bar',
                    category: 'cat1,bar'
                }
            })
        ).toEqual(new Marker({
            markerId: '',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'text',
            address: 'place_name',
            description: '',
            link: '',
            color: '#f34b21',
            categories: [
                {code: 'bar', icon: 'bar'},
                {code: 'cat1', icon: ''},
            ],
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        }));
    });

    test('it builds a marker from a location', async () => {
        expect(
            Marker.fromLocation(12.12354, 32.123568)
        ).toEqual(
            new Marker({
                markerId: '',
                mapboxId: '',
                icon: 'marker',
                latitude: 12.12354,
                longitude: 32.123568,
                name: '',
                address: '',
                description: '',
                link: '',
                color: '#f34b21',
                categories: [],
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('it turns marker categories into category option', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            categories: [
                {code: 'restaurant', icon: 'restaurant-icon'},
                {code: 'bar', icon: 'bar-icon'},
            ],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.turnMarkerCategoriesToCategories()
        ).toEqual([
            new Category({
                code: 'restaurant',
                icon: 'restaurant-icon',
            }),
            new Category({
                code: 'bar',
                icon: 'bar-icon',
            }),
        ]);
    });

    test('it edits marker categories and it update icon depending on new categories', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            categories: [
                {code: 'bar', icon: 'bar-icon'},
                {code: 'restaurant', icon: 'restaurant-icon'},
            ],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editCategories([
                new Category({
                    code: 'restaurant',
                    icon: 'restaurant-icon',
                }),
                new Category({
                    code: 'park',
                    icon: 'park-icon',
                }),
            ])
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'restaurant',
                name: 'marker name',
                address: 'place_name',
                description: 'marker description',
                link: 'marker link',
                color: '#f34b21',
                categories: [
                    {code: 'restaurant', icon: 'restaurant-icon'},
                    {code: 'park', icon: 'park-icon'},
                ],
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('it edits marker name', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editName('new marker name')
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'new marker name',
                address: 'place_name',
                description: 'marker description',
                link: 'marker link',
                color: '#f34b21',
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('it edits marker description', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editDescription('new marker description')
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'marker name',
                address: 'place_name',
                description: 'new marker description',
                link: 'marker link',
                color: '#f34b21',
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('it edits marker link', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editLink('new marker link')
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'marker name',
                address: 'place_name',
                description: 'marker description',
                link: 'new marker link',
                color: '#f34b21',
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });


    test('it edits the property hideOnMapAccessibleThroughLink', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editHideOnMapAccessibleThroughLink(true)
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'marker name',
                address: 'place_name',
                description: 'marker description',
                link: 'marker link',
                color: '#f34b21',
                addedToMap: false,
                hideOnMapAccessibleThroughLink: true
            })
        );
    });

    test('it edits marker address', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editAddress('new marker address')
        ).toEqual(
            new Marker({
                markerId: 'markerId',
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'marker name',
                address: 'new marker address',
                description: 'marker description',
                link: 'marker link',
                color: '#f34b21',
                addedToMap: false,
                hideOnMapAccessibleThroughLink: false
            })
        );
    });

    test('it moves a marker to a new location', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.move(44.5423, 53.4321)).toEqual(new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 44.5423,
            longitude: 53.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        }));
    });

    test('it check if a marker is identified by the given id', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            description: 'marker description',
            link: 'marker link',
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.isIdentifiedBy('markerId')).toEqual(true);
        expect(marker.isIdentifiedBy('id')).toEqual(false);
    });

    test('it turns a marker into data to submit', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: [
                {code: 'restaurant', icon: 'restaurant-icon'},
                {code: 'bar', icon: 'bar-icon'},
            ],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.toDataToSubmit()).toEqual({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: ['restaurant', 'bar'],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });
    });

    test('it turns a marker into a LnglatBounds', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: [
                {code: 'restaurant', icon: 'restaurant-icon'},
                {code: 'bar', icon: 'bar-icon'},
            ],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.toLngLatBounds()).toEqual(
            new LngLatBounds(
                [23.4321, 34.5423],
                [23.4321, 34.5423]
            )
        );
    });

    test('it turns a marker into a LngLat', async () => {
        const marker = new Marker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: [
                {code: 'restaurant', icon: 'restaurant-icon'},
                {code: 'bar', icon: 'bar-icon'},
            ],
            color: '#f34b21',
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.toLngLat()).toEqual(
            new LngLat(23.4321, 34.5423)
        );
    });
});

describe('thumbnail domain', () => {
    test('it builds a thumbnail from state', async () => {
        expect(
            Thumbnail.fromState({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            })
        ).toEqual(
            new Thumbnail({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            })
        );
    });

    test('it turns a thumbnail into a photo props', async () => {
        const thumbnail = new Thumbnail({
            url: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toPhotoProps()
        ).toEqual({
            src: 'http://localhost/map/photo.jpeg',
            key: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });
    });

    test('it turns a thumbnail into a image gallery item', async () => {
        const thumbnail = new Thumbnail({
            url: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toImageGalleryItem()
        ).toEqual({
            original: 'http://localhost/map/photo.jpeg',
            thumbnail: 'http://localhost/map/photo.jpeg',
        });
    });
});