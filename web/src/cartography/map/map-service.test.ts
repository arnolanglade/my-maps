import {
    extractIconFromSearchResult,
    extractCategoriesFromSearchResult,
    createMarkerFromSearchResult,
} from "./map-service";

describe('map service', () => {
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
        })).toEqual(['cat1','cat2','cat3']);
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

    test('it extract marker icon from search result', async () => {
        expect(extractIconFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                maki: 'bar',
                category: 'cat1,cat2,museum'
            }
        })).toEqual('bar');
    });

    test('it extract marker icon from categories', async () => {
        expect(extractIconFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {
                category: 'cat1,cat2,museum'
            }
        })).toEqual('museum');
    });

    test('it returns the default marker icon if it is not possible to extract icon', async () => {
        expect(extractIconFromSearchResult({
            center: [23.4321, 34.5423],
            id: 'id',
            place_type: 'place_type',
            text: 'text',
            place_name: 'place_name',
            properties: {}
        })).toEqual('marker');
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
            markerId: 'id',
            latitude: 34.5423,
            longitude: 23.4321,
            icon: 'bar',
            name: 'text',
            address: 'place_name',
            color: '#f34b21',
            categories: ['bar', 'cat1'],
            addedToMap: false
        });
    });
});
