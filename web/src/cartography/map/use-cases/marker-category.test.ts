import {askForAllCategories} from "./marker-category";
import {Category} from "../domain/marker-category";

describe('Marker category use cases', () => {

    test('it ask for available categories to add them on a marker', async () => {
        HttpMock.onGet('/categories').reply(200, [
            {
                code: 'bar',
                icon: 'bar-icon'
            },
            {
                code: 'restaurant',
                icon: 'restaurant-icon'
            },
        ]);

        const categories = await askForAllCategories();

        expect(categories).toEqual([
            new Category({
                code: 'bar',
                icon: 'bar-icon'
            }),
            new Category({
                code: 'restaurant',
                icon: 'restaurant-icon'
            })
        ]);
    });
});
