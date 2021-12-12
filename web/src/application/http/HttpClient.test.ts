import HttpClient from "./HttpClient";
import history from '../history';
import {waitFor} from '@testing-library/react';
import {HttpMock} from "../../setupTests";

describe('HttpClient', () => {
    const httpClient: HttpClient = new HttpClient();

    test('when a post request is sent and a HTTP 401 response is returned then user are redirected to the login page', async () => {
        HttpMock.onPost().reply(401);
        history.push('/maps')

        try {
            await httpClient.post('/maps/add-marker');
        } catch (e) {
        }

        await waitFor(() => {
            expect(history.location.pathname).toBe("/login");
        });
    });

    test('when a delete request is sent and a HTTP 401 response is returned then user are redirected to the login page', async () => {
        HttpMock.onDelete().reply(401);
        history.push('/maps')

        try {
            await httpClient.delete('/maps/delete-marker');
        } catch (e) {
        }

        await waitFor(() => {
            expect(history.location.pathname).toBe("/login");
        });
    });

    test('when a get request is sent and a HTTP 401 response is returned then user are redirected to the login page', async () => {
        HttpMock.onGet().reply(401);
        history.push('/maps')

        try {
            await httpClient.get('/maps/add-marker');
        } catch (e) {
        }

        await waitFor(() => {
            expect(history.location.pathname).toBe("/login");
        });
    });
});
