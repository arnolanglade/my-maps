import {MarkerCategory} from "./marker-category";

describe('Marker category model', () => {
    test('should return a label for the given locale', async () => {
        const markerCategory = new MarkerCategory({
            code: 'bar',
            icon: 'bar',
            iconColor: '',
            labelEn: 'bar label en',
            labelFr: 'bar label fr',
        })

        expect(markerCategory.label('fr')).toEqual('bar label fr')
    });
    test('should return the marker category code if the translation does not exist', async () => {
        const markerCategory = new MarkerCategory({
            code: 'bar',
            icon: 'bar',
            iconColor: '',
            labelEn: 'bar label en',
            labelFr: '',
        })

        expect(markerCategory.label('fr')).toEqual('bar')
    });
});