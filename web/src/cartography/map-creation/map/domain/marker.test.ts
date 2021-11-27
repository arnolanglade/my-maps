import {LngLat, LngLatBounds} from "mapbox-gl";
import {Marker} from "./marker";
import {Category} from "../../marker-category/domain";

export const aMarker = (state = {}) => new Marker({
    ...{
        markerId: 'markerId',
        mapboxId: 'poi.432565463563',
        icon: 'marker',
        latitude: 23.43212,
        longitude: 43.45432,
        name: 'Marker name',
        address: 'Marker address',
        description: 'marker description',
        link: 'marker link',
        color: '#FFF',
        categories: [
            {code: 'bar', icon: ''},
            {code: 'museum', icon: ''}
        ],
        addedToMap: true,
        hideOnMapAccessibleThroughLink: false,
        addedAt: '',
    },
    ...state
});

describe('Marker model', () => {
    test('should build a marker from a search result', async () => {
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
        ).toEqual(aMarker({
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
            hideOnMapAccessibleThroughLink: false,
            addedAt: '',
        }));
    });

    test('should build a marker from a location', async () => {
        expect(
            Marker.fromLocation(12.12354, 32.123568)
        ).toEqual(
            aMarker({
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
                hideOnMapAccessibleThroughLink: false,
                addedAt: '',
            })
        );
    });

    test('should turn marker categories into category option', async () => {
        const marker = aMarker({
            categories: [
                {code: 'restaurant', icon: 'restaurant-icon'},
                {code: 'bar', icon: 'bar-icon'},
            ],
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


    test('should edit marker name', async () => {
        const marker = aMarker({
            name: 'marker name',
        });

        expect(
            marker.editName('new marker name')
        ).toEqual(
            aMarker({
                name: 'new marker name',
            })
        );
    });

    test('should edit marker property', async () => {
        const marker = aMarker({
            name: 'marker name',
        });

        expect(
            marker.editMarker('name', 'new marker name')
        ).toEqual(
            aMarker({
                name: 'new marker name',
            })
        );
    });

    test('should edit marker categories and it updates icon depending on new categories', async () => {
        const marker = aMarker({
            categories: [
                {code: 'bar', icon: 'bar-icon'},
                {code: 'restaurant', icon: 'restaurant-icon'},
            ],
        });

        expect(
            marker.editMarker('categories', [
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
            aMarker({
                icon: 'restaurant',
                categories: [
                    {code: 'restaurant', icon: 'restaurant-icon'},
                    {code: 'park', icon: 'park-icon'},
                ],
            })
        );
    });

    test('should edit marker description', async () => {
        const marker = aMarker({
            description: 'marker description',
        });

        expect(
            marker.editDescription('new marker description')
        ).toEqual(
            aMarker({
                description: 'new marker description',
            })
        );
    });

    test('should edit marker link', async () => {
        const marker = aMarker({
            link: 'marker link',
        });

        expect(
            marker.editLink('new marker link')
        ).toEqual(
            aMarker({
                link: 'new marker link',
            })
        );
    });

    test('should edit the property hideOnMapAccessibleThroughLink', async () => {
        const marker = aMarker({
            hideOnMapAccessibleThroughLink: false
        });

        expect(
            marker.editHideOnMapAccessibleThroughLink(true)
        ).toEqual(
            aMarker({
                hideOnMapAccessibleThroughLink: true
            })
        );
    });

    test('should edit marker address', async () => {
        const marker = aMarker({
            address: 'marker address',
        });

        expect(
            marker.editAddress('new marker address')
        ).toEqual(
            aMarker({
                address: 'new marker address',
            })
        );
    });

    test('should move a marker to a new location', async () => {
        const marker = aMarker({
            latitude: 34.5423,
            longitude: 23.4321,
        });

        expect(
            marker.move(44.5423, 53.4321)
        ).toEqual(
            aMarker({
                latitude: 44.5423,
                longitude: 53.4321,
            })
        );
    });

    test('should check if a marker is identified by the given id', async () => {
        const marker = aMarker({
            markerId: 'markerId',
        });

        expect(marker.isIdentifiedBy('markerId')).toEqual(true);
        expect(marker.isIdentifiedBy('id')).toEqual(false);
    });

    test('should turn a marker into data to submit', async () => {
        const marker = aMarker({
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

    test('should turn a marker into a LnglatBounds', async () => {
        const marker = aMarker({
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

    test('should turn a marker into a LngLat', async () => {
        const marker = aMarker({
            latitude: 34.5423,
            longitude: 23.4321,
        });

        expect(marker.toLngLat()).toEqual(
            new LngLat(23.4321, 34.5423)
        );
    });
});
