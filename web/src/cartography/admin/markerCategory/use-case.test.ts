import {getAllCategoriesToDisplayDatagrid} from "./use-case";

describe('marker category use cases', () => {
    test('it gets all categories to display them on a datagrid', async () => {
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
});
