import {
    Category
} from "./domain";

describe('category domain', () => {
    test('it turns a category into datagrid row model', async () => {
        expect(new Category({code: 'bar', icon: 'bar-icon'}).toDatagridRow()).toEqual({
            id: 'bar',
            code: 'bar',
            icon: 'bar-icon'
        });
    });
});
