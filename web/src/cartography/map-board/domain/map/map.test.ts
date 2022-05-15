import {Map, MapState} from "./map";
import {aMarker} from "./marker.test";

export const aMap = (state = {}): Map => Map.fromState({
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
                latitude: 47.206724,
                longitude: -1.554783,
                name: 'name',
                address: 'address',
                description: 'marker description',
                link: 'marker link',
                categories: ['bar'],
                hideOnMapAccessibleThroughLink: false,
                addedAt: '2021-11-06 10:29:02.112856+00',
                markerGallery: [],
            },
        ],
        markerCategories: ['restaurant'],
    },
    ...state
});

export const aMapResponse = (state = {}): MapState => ({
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
                latitude: 47.206724,
                longitude: -1.554783,
                name: 'name',
                address: 'address',
                description: 'marker description',
                link: 'marker link',
                categories: ['bar'],
                hideOnMapAccessibleThroughLink: false,
                addedAt: '2021-11-06 10:29:02.112856+00',
                markerGallery: [],
            },
        ],
        markerCategories: ['bar'],
    },
    ...state
});

export const aMapListResponse = (state = {}): MapState => ({
    ...{
        mapId: 'mapId',
        owner: 'arn0',
        name: 'map name',
        description: 'description',
        cartographersAllowedToEditMap: ['billy'],
        accessibleThroughLink: false,
        tag: 'city',
        markers: [],
        markerCategories: [],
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
                markers: [],
                markerCategories: [],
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
            markerCategories: ['bar'],
            markers: [
                {
                    markerId: 'markerId',
                    mapboxId: 'id',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    categories: [
                        'bar',
                    ],
                    hideOnMapAccessibleThroughLink: false,
                    addedAt: '2021-11-06 10:29:02.112856+00',
                    markerGallery: []
                },
            ],
        })).toEqual(aMap({markerCategories: ['bar']}));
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

    test('should not filter the marker categories by default', () => {
        const map = aMap({
            markers: [
                {name: 'bar', categories: ['bar']},
                {name: 'restaurant', categories: ['restaurant']},
            ],
        });

        expect(map.markers()).toHaveLength(2);
    });

    test('should filter the marker by category', () => {
        const map = aMap({
            markers: [
                {name: 'bar', categories: ['bar']},
                {name: 'restaurant', categories: ['restaurant']},
            ],
        });

        expect(map.markersFilteredByCategory(['bar']).shift().name()).toEqual('bar');
    });

    test('should not filter the markers by category when no category is provided', () => {
        const map = aMap({
            markers: [
                {name: 'bar', categories: ['bar']},
                {name: 'restaurant', categories: ['restaurant']},
            ],
        });

        expect(map.markersFilteredByCategory([])).toHaveLength(0);
    });

    test('should not filter the markers by category when no category is provided', () => {
        const map = aMap({
            markers: [
                {name: 'bar', categories: ['bar']},
                {name: 'restaurant', categories: []},
            ],
        });

        expect(map.markersFilteredByCategory([]).shift().name()).toEqual('restaurant');
    });

    test('should add a search result marker to the map', () => {
        const map = aMap({
            markers: [],
        });

        const marker = aMarker();

        const newMap = map.addMarker(marker);

        expect(newMap.markers()).toEqual([marker]);
    });

    test('should overwrite the previous search result marker by the new one', () => {
        const map = aMap({
            markers: [],
        });

        const mapWithFirstMarker = map.addMarker(aMarker({markerId: '', name: 'first'}));
        const marker = aMarker({markerId: '', name: 'second'});
        const mapWithSecondMarker = mapWithFirstMarker.addMarker(marker);

        expect(mapWithSecondMarker.markers()).toEqual([marker]);
    });

    test('should remove search result from the markers', () => {
        const map = aMap({
            markers: [
                {markerId: 'markerId'},
                {markerId: 'otherMarkerId'},
                {markerId: ''},
            ],
        });
        const newMap = map.removeSearchResultMarker();

        expect(newMap.markers()).toHaveLength(2);
    });

    test('should get a marker by its id', () => {
        const map = aMap({
            markers: [
                {markerId: 'markerId'},
                {markerId: 'otherMarkerId'},
            ],
        });

        expect(
            map.getMarkerById('otherMarkerId').markerId()
        ).toEqual('otherMarkerId');
    });

    test('should refresh map viewport when the map has markers added on it', () => {
        const mapWithMarkers = aMap({
            markers: [
                {
                    markerId: '1',
                    mapboxId: 'id',
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    hideOnMapAccessibleThroughLink: false
                },
                {
                    markerId: '2',
                    mapboxId: 'id',
                    latitude: 47.1573855,
                    longitude: -1.6048395,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
                    hideOnMapAccessibleThroughLink: false
                },
                {
                    markerId: '3',
                    mapboxId: 'id',
                    latitude: 47.212177,
                    longitude: -1.561763,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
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
                    latitude: 47.206724,
                    longitude: -1.554783,
                    name: 'name',
                    address: 'address',
                    description: 'marker description',
                    link: 'marker link',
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

    test('should get the last added marker', () => {
        const map = aMap({
            markers: [
                {
                    markerId: '1',
                    addedAt: '2021-11-09 10:29:02.112856+00',
                },
                {
                    markerId: '2',
                    addedAt: '2021-11-03 10:29:02.112856+00',
                },
                {
                    markerId: '3',
                    addedAt: '2021-11-06 10:29:02.112856+00',
                },
                {
                    markerId: '4',
                    addedAt: '2021-11-09 10:00:02.112856+00',
                },
            ],
        });

        expect(
            map.getLastAddedMarker()?.markerId()
        ).toEqual('1');
    });
});
