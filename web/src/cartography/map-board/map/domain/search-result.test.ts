import {SearchResultProperties} from "./search-result";

describe('SearchResultProperties model', () => {
    test('it extracts categories from search result', async () => {
        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, historic site'
        }).extractCategories()).toEqual([
            'cat1',
            'cat2',
            'cat3',
            'historic-site',
        ]);
    });

    test('it extracts categories from unset categories', async () => {
        expect(new SearchResultProperties({}).extractCategories()).toEqual([]);
    });

    test('it adds the maki icon to categories if it does not match the first category', async () => {
        expect(new SearchResultProperties({
            category: 'bar, cat2, cat3',
            maki: 'beer'
        }).extractCategories()).toEqual([
            'beer',
            'bar',
            'cat2',
            'cat3',
        ]);
    });

    test('it moves the category to the beginning of the category list the maki icon that matches it', async () => {
        expect(new SearchResultProperties({
            category: 'cat1, cat2, cat3, beer',
            maki: 'beer'
        }).extractCategories()).toEqual([
            'beer',
            'cat1',
            'cat2',
            'cat3',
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
