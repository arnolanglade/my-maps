import {getAllCategoriesDataGridRows} from "./marker-category";
import {HttpMock} from "../../../../setupTests";

describe('marker category use cases', () => {
    test('it gets all categories to display them on a datagrid', async () => {
        HttpMock.onGet('/admin/categories').reply(200, [
            {
                code: 'bar',
                icon: 'bar-icon',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
            {
                code: 'restaurant',
                icon: 'restaurant-icon',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
        ]);

        const categories = await getAllCategoriesDataGridRows();

        expect(categories).toEqual([
            {
                id: 'bar',
                code: 'bar',
                icon: 'bar-icon',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
            {
                id: 'restaurant',
                code: 'restaurant',
                icon: 'restaurant-icon',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            }
        ]);
    });
});
