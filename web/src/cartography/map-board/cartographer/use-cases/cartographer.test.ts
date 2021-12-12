import {askForAllCartographers, getProfile} from "./cartographer";
import {HttpMock} from "../../../../setupTests";

describe('Cartographer use cases', () => {
    test('it gets the cartographer profile', async () => {
        HttpMock.onGet('/cartographers/profile').reply(200,
            {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: false}
        );

        const map = await getProfile();

        expect(map).toEqual(
            {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: false}
        );
    });

    test('it asks for cartographer registered on the platform', async () => {
        HttpMock.onGet('/cartographers').reply(200, [
            {
                username: 'arn0',
            },
            {
                username: 'arn0',
            },
        ]);

        const maps = await askForAllCartographers();

        expect(maps).toEqual([
            {
                username: 'arn0',
            },
            {
                username: 'arn0',
            },
        ]);
    });
});
