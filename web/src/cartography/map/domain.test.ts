import {
    createMarkerFromLocation,
    createMarkerFromSearchResult,
    extractCategoriesFromSearchResult, MarkerClass,
    refreshMapViewportFromMap,
} from "./domain";

describe('map domain', () => {
    test('it extracts categories from search result', async () => {
        expect(extractCategoriesFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                category: 'cat1, cat2, cat3'
            }
        })).toEqual(['cat1', 'cat2', 'cat3']);
    });

    test('it extracts categories from unset categories', async () => {
        expect(extractCategoriesFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {}
        })).toEqual([]);
    });

    test('it adds the maki icon to categories if it does not match the first category', async () => {
        expect(extractCategoriesFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                category: 'bar, cat2, cat3',
                maki: 'beer'
            }
        })).toEqual(['beer', 'bar', 'cat2', 'cat3']);
    });

    test('it moves the category to the beginning of the category list the maki icon that matches it', async () => {
        expect(extractCategoriesFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                category: 'cat1, cat2, cat3, beer',
                maki: 'beer'
            }
        })).toEqual(['beer', 'cat1', 'cat2', 'cat3']);
    });

    test('it creates marker from search result', async () => {
        expect(createMarkerFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                maki: 'bar',
                category: 'cat1,bar'
            }
        })).toEqual({
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'text',
            address: 'place_name',
            color: '#f34b21',
            categories: [
                {code: 'bar', icon: 'bar'},
                {code: 'cat1', icon: 'cat1'},
            ],
            addedToMap: false
        });
    });

    test('it creates a marker from a location', async () => {
        expect(createMarkerFromLocation(12.12354, 32.123568)).toEqual({
            mapboxId: '',
            icon: 'marker',
            latitude: 12.12354,
            longitude: 32.123568,
            name: '',
            address: '',
            color: '#f34b21',
            categories: [],
            addedToMap: false,
        });
    });

    test('it computes map viewport from a list of marker', async () => {
        expect(
            refreshMapViewportFromMap(
                {height: 1024, width: 1024},
                {
                    mapId: 'mapId',
                    name: 'name',
                    markers: [
                        {
                            mapboxId: 'id',
                            icon: 'bar',
                            latitude: 47.206724,
                            longitude: -1.554783,
                            name: 'name',
                            address: 'address',
                            color: '#FFF',
                            addedToMap: true,
                        },
                        {
                            mapboxId: 'id',
                            icon: 'bar',
                            latitude: 47.1573855,
                            longitude: -1.6048395,
                            name: 'name',
                            address: 'address',
                            color: '#FFF',
                            addedToMap: true,
                        },
                        {
                            mapboxId: 'id',
                            icon: 'bar',
                            latitude: 47.212177,
                            longitude: -1.561763,
                            name: 'name',
                            address: 'address',
                            color: '#FFF',
                            addedToMap: true,
                        },
                    ]
                }
            )
        ).toEqual({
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
        const viewport = refreshMapViewportFromMap(
            {height: 1024, width: 1024},
            {
                mapId: 'mapId',
                name: 'name',
                markers: [
                    {
                        mapboxId: 'id',
                        icon: 'bar',
                        latitude: 47.206724,
                        longitude: -1.554783,
                        name: 'name',
                        address: 'address',
                        color: '#FFF',
                        addedToMap: true,
                    },
                ]
            }
        );

        expect(viewport.zoom).toEqual(10);
    });

    test('The map is centered on France if there is no marker in it', async () => {
        const viewport = refreshMapViewportFromMap(
            {height: 1024, width: 1024},
            {mapId: 'mapId', name: 'name', markers: []}
        );

        expect(viewport.latitude).toEqual(46.2276);
        expect(viewport.longitude).toEqual(2.2137);
        expect(viewport.zoom).toEqual(5);
    });
});

describe('Marker model', () => {
    test('it builds a marker from a search result', async () => {
        expect(
            MarkerClass.fromSearchResult({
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
        ).toEqual(new MarkerClass({
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'text',
            address: 'place_name',
            color: '#f34b21',
            categories: [
                {code: 'bar', icon: 'bar'},
                {code: 'cat1', icon: 'cat1'},
            ],
            addedToMap: false
        }));
    });

    test('it builds a marker from a location', async () => {
        expect(
            MarkerClass.fromLocation(12.12354, 32.123568)
        ).toEqual(
            new MarkerClass({
                mapboxId: '',
                icon: 'marker',
                latitude: 12.12354,
                longitude: 32.123568,
                name: '',
                address: '',
                color: '#f34b21',
                categories: [],
                addedToMap: false,
            })
        );
    });

    test('it edits the marker name and categories properties', async () => {
        const marker = new MarkerClass({
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'marker name',
            address: 'place_name',
            color: '#f34b21',
            categories: [
                {code: 'bar', icon: 'bar'},
                {code: 'cat1', icon: 'cat1'},
            ],
            addedToMap: false
        });

        expect(
            marker.edit(
                'new marker name',
                [
                    {
                        code: 'restaurant',
                        icon: 'restaurant-icon',
                    }
                ]
            )
        ).toEqual(
            new MarkerClass({
                mapboxId: 'id',
                latitude: 34.5423,
                longitude: 23.4321,
                icon: 'bar',
                name: 'new marker name',
                address: 'place_name',
                color: '#f34b21',
                categories: [
                    {code: 'restaurant', icon: 'restaurant-icon'},
                ],
                addedToMap: false
            })
        );
    });
});
