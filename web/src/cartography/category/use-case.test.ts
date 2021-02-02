import {askForAllCategories, getAllCategoriesToDisplayDatagrid} from "./use-case";
import {CategoryClass} from "./domain";

describe('category use cases', () => {
    test('it get all categories to display them on a datagrid', async () => {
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

        const categories = await getAllCategoriesToDisplayDatagrid();

        expect(categories).toEqual([
            {
                id: 'bar',
                code: 'bar',
                icon: 'bar-icon'
            },
            {
                id: 'restaurant',
                code: 'restaurant',
                icon: 'restaurant-icon'
            }
        ]);
    });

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
            new CategoryClass({
                code: 'bar',
                icon: 'bar-icon'
            }),
            new CategoryClass({
                code: 'restaurant',
                icon: 'restaurant-icon'
            })
        ]);
    });
});
