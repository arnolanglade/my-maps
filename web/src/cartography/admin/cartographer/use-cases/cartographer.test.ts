import {getAllCartographerDataGridRows} from "./cartographer";
import {HttpMock} from "../../../../setupTests";

describe('cartographers use cases', () => {
    test('should gets all cartographer datagrid rows', async () => {
        HttpMock.onGet('/admin/cartographers').reply(200, [
            {
                id: 'ada9ff06-f513-4514-bb92-15e1422a72e2',
                username: 'arn0',
                isAdmin: true
            },
            {
                id: '86b25668-35fe-4291-b48d-1692ec5bab30',
                username: 'marie',
                isAdmin: false,
            },
        ]);

        const cartographers = await getAllCartographerDataGridRows();

        expect(cartographers).toEqual([
            {
                id: 'ada9ff06-f513-4514-bb92-15e1422a72e2',
                username: 'arn0',
                isAdmin: true
            },
            {
                id: '86b25668-35fe-4291-b48d-1692ec5bab30',
                username: 'marie',
                isAdmin: false,
            },
        ]);
    });
});
