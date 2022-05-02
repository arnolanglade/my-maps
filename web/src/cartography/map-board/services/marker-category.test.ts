import {askForAllCategories} from "./marker-category";
import {MarkerCategory} from "../domain/marker-category/marker-category";
import {HttpMock} from "../../../setupTests";
import {aMarkerCategory, aMarkerCategoryResponse} from "../domain/marker-category/marker-category.test";

describe('Marker category use cases', () => {

    test('it ask for available categories to add them on a marker', async () => {
        HttpMock.onGet('/categories').reply(200, [
            aMarkerCategoryResponse({
                code: 'bar',
                icon: 'bar-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            }),
            aMarkerCategoryResponse({
                code: 'restaurant',
                icon: 'restaurant-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            }),
        ]);

        const categories = await askForAllCategories();

        expect(categories).toEqual([
            aMarkerCategory({
                code: 'bar',
                icon: 'bar-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            }),
            aMarkerCategory({
                code: 'restaurant',
                icon: 'restaurant-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            })
        ]);
    });
});
