import {
    CategoryClass
} from "./domain";

describe('category domain', () => {
    test('it turns a category into datagrid row model', async () => {
        expect(new CategoryClass({code: 'bar', icon: 'bar-icon'}).toDatagridRow()).toEqual({
            id: 'bar',
            code: 'bar',
            icon: 'bar-icon'
        });
    });

    test('it turns a category into autocomplete model', async () => {
        expect(new CategoryClass({code: 'bar', icon: 'bar-icon'}).toAutocompleteOption()).toEqual({
            code: 'bar',
            label: 'bar',
            icon: 'bar-icon'
        });
    });
});
