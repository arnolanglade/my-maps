import {SearchResultProperties} from "./search-result";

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
