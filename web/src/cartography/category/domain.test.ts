import {
    CategoryClass
} from "./domain";

describe('category domain', () => {
    test('it turns a category into datagrid row model', async () => {
        expect(new CategoryClass({code: 'bar', icon: 'bar-icon'}).toDatagridRowModel()).toEqual({
            id: 'bar',
            code: 'bar',
            icon: 'bar-icon'
        });
    });

    test('it turns a category into autocomplete model', async () => {
        expect(new CategoryClass({code: 'bar', icon: 'bar-icon'}).toAutocompleteModel()).toEqual({
            code: 'bar',
            label: 'bar',
            icon: 'bar-icon'
        });
    });
});
