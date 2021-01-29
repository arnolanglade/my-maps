import {getAllCategoriesToDisplayDatagrid} from "./use-case";

describe('category use cases', () => {
    test('it get all categories', async () => {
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
