import {LngLat, LngLatBounds} from "mapbox-gl";
import {Marker, MarkerAssetState, MarkerState} from "./marker";
import {MarkerCategory} from "../marker-category/marker-category";
import {aMarkerCategory} from "../marker-category/marker-category.test";

export const aMarker = (state: Partial<MarkerState> = {}) => new Marker({
    ...{
        markerId: 'markerId',
        mapboxId: 'poi.432565463563',
        latitude: 23.43212,
        longitude: 43.45432,
        name: 'Marker name',
        address: 'Marker address',
        description: 'marker description',
        link: 'marker link',
        categories: [
            'bar',
            'museum',
        ],
        hideOnMapAccessibleThroughLink: false,
        addedAt: '',
        markerGallery: [],
    },
    ...state
});

export const aSearchResultMarker = (state: Partial<MarkerState> = {}) => aMarker({...state, ...{markerId: ''}});

export const aMarkerResponse = (state = {}): MarkerState => ({
    ...{
        markerId: 'markerId',
        mapboxId: 'poi.432565463563',
        latitude: 23.43212,
        longitude: 43.45432,
        name: 'Marker name',
        address: 'Marker address',
        description: 'marker description',
        link: 'marker link',
        categories: [
            'bar',
            'museum',
        ],
        hideOnMapAccessibleThroughLink: false,
        addedAt: '',
        markerGallery: [],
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
            name: 'text',
            address: 'place_name',
            description: '',
            link: '',
            categories: [
                'bar',
                'cat1',
            ],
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
                latitude: 12.12354,
                longitude: 32.123568,
                name: '',
                address: '',
                description: '',
                link: '',
                categories: [],
                hideOnMapAccessibleThroughLink: false,
                addedAt: '',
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

    test('should true if the marker is added on the map', async () => {
        const marker = aMarker({
            markerId: 'markerId',
        });

        expect(marker.isAddedToTheMap()).toBeTruthy();
    });

    test('should false if the marker is not added on the map', async () => {
        const marker = aMarker({
            markerId: '',
        });

        expect(marker.isAddedToTheMap()).toBeFalsy();
    });

    test('should edit marker categories and it updates icon depending on new categories', async () => {
        const marker = aMarker({
            categories: [
                'bar',
                'restaurant',
            ],
        });

        expect(
            marker.editMarker('categories', [
                new MarkerCategory({
                    code: 'restaurant',
                    icon: 'restaurant-icon',
                    iconColor: '',
                    labelEn: '',
                    labelFr: '',
                }),
                new MarkerCategory({
                    code: 'park',
                    icon: 'park-icon',
                    iconColor: '',
                    labelEn: '',
                    labelFr: '',
                }),
            ])
        ).toEqual(
            aMarker({
                categories: [
                    'restaurant',
                    'park',
                ],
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
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: [
                'restaurant',
                'bar',
            ],
            hideOnMapAccessibleThroughLink: false
        });

        expect(marker.toDataToSubmit()).toEqual({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: ['restaurant', 'bar'],
            hideOnMapAccessibleThroughLink: false
        });
    });

    test('should turn a marker into a LnglatBounds', async () => {
        const marker = aMarker({
            markerId: 'markerId',
            mapboxId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            name: 'marker name',
            address: 'marker address',
            description: 'marker description',
            link: 'marker link',
            categories: [
                'restaurant',
                'bar',
            ],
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

    test('should return marker gallery asset ids', async () => {
        const marker = aMarker({
            markerGallery: [
                {
                    assetId: 'f6dc7aa6-5d5e-4b95-9e80-88b6ed779139',
                    thumbnail: 'thumbnail',
                    width: 100,
                    height: 120,
                }
            ],
        });

        expect(marker.markerGalleryAssetId()).toEqual(['f6dc7aa6-5d5e-4b95-9e80-88b6ed779139']);
    });

    test('should return marker gallery asset thumbnail', async () => {
        const marker = aMarker({
            markerGallery: [
                {
                    'assetId': 'f6dc7aa6-5d5e-4b95-9e80-88b6ed779139',
                    'thumbnail': 'http://url.com',
                    'width': 10,
                    'height': 20,
                }
            ],
        });

        expect(marker.markerGalleryAssetThumbnail()).toEqual([
            {
                key: 'f6dc7aa6-5d5e-4b95-9e80-88b6ed779139',
                src: 'http://url.com',
                width: 10,
                height: 20,
            }
        ]);
    });

    test('should return the default marker if the marker categories does not match an existing marker categories', async () => {
        const marker = aMarker({
            categories: ['museum'],
        });

        expect(marker.icon([
            aMarkerCategory({code: 'bar', icon: 'bar'}),
            aMarkerCategory({code: 'pub', icon: 'pub'}),
        ])).toEqual({
            icon: 'marker',
            color: '#2196F3',
        });
    });

    test('should find the icon from the given marker categories that match the first marker category code', async () => {
        const marker = aMarker({
            categories: ['museum', 'pub'],
        });

        expect(marker.icon([
            aMarkerCategory({code: 'restaurant', icon: 'restaurant'}),
            aMarkerCategory({code: 'pub', icon: 'beer', iconColor: '#FF0000'}),
        ])).toEqual({
            icon: 'beer',
            color: '#FF0000',
        });
    });
});
