import {LngLat, LngLatBounds} from "mapbox-gl";
import {Marker} from "./marker";
import {Category} from "../../marker-category/domain";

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

    test('it edits marker categories and it updates icon depending on new categories', async () => {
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

    test('it checks if a marker is identified by the given id', async () => {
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
