import {askForAllCategories} from "./marker-category";
import {MarkerCategory} from "../domain/marker-category";
import {HttpMock} from "../../../../setupTests";

describe('Marker category use cases', () => {

    test('it ask for available categories to add them on a marker', async () => {
        HttpMock.onGet('/categories').reply(200, [
            {
                code: 'bar',
                icon: 'bar-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
            {
                code: 'restaurant',
                icon: 'restaurant-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
        ]);

        const categories = await askForAllCategories();

        expect(categories).toEqual([
            new MarkerCategory({
                code: 'bar',
                icon: 'bar-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            }),
            new MarkerCategory({
                code: 'restaurant',
                icon: 'restaurant-icon',
                iconColor: '#FFF',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            })
        ]);
    });
});
