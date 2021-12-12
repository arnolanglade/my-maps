import {MarkerCategory, MarkerCategoryState} from "./marker-category";

export const aMarkerCategory = (state = {}): MarkerCategory => new MarkerCategory({
    ...{
        code: 'bar',
        icon: 'bar',
        iconColor: '#FFF',
        labelEn: 'bar label en',
        labelFr: 'bar label fr',
    },
    ...state
});

export const aMarkerCategoryResponse = (state = {}): MarkerCategoryState => ({
    ...{
        code: 'bar',
        icon: 'bar',
        iconColor: '#FFF',
        labelEn: 'bar label en',
        labelFr: 'bar label fr',
    },
    ...state
});

describe('Marker category model', () => {
    test('should return a label for the given locale', async () => {
        const markerCategory = aMarkerCategory({labelFr: 'bar label fr'});

        expect(markerCategory.label('fr')).toEqual('bar label fr')
    });
    test('should return the marker category code if the translation does not exist', async () => {
        const markerCategory = aMarkerCategory({code: 'bar', labelFr: ''});

        expect(markerCategory.label('fr')).toEqual('bar')
    });
});
