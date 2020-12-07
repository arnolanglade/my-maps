import React from 'react';
import {render, waitFor, screen, fireEvent} from '@testing-library/react';
import MapEdition from "./MapEdition";
import {MemoryRouter, Route} from "react-router-dom";
import IntlProvider from "../../../application/internationalization";

describe('Map Edition', () => {
    test('it displays the map name', async () => {
        HttpMock.onGet('/cartographers').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com'
        });

        HttpMock.onGet('/maps/ca5c4290-3223-4fd7-b884-a5094721a969').reply(200, {
            id: 'ca5c4290-3223-4fd7-b884-a5094721a969',
            name: 'Edimbourg',
            markers: []
        });

        HttpMock.onGet('/maps').reply(200, []);

        render(
            <IntlProvider locale='en' messages={{
                "cartography.maps.title": "Your maps",
            }}>
                <MemoryRouter initialEntries={["/maps/ca5c4290-3223-4fd7-b884-a5094721a969"]}>
                    <Route path='/maps/:mapId'>
                        <MapEdition/>
                    </Route>
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            screen.getByText('Edimbourg');
        });
    });

    test('it opens the map list drawer', async () => {
        HttpMock.onGet('/cartographers').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com'
        });

        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: 'id',
                name: 'Edimbourg'
            }
        ]);

        render(
            <IntlProvider locale='en' messages={{
                "cartography.maps.title": "Your maps",
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapEdition/>
                </MemoryRouter>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('openMapListDrawer'));

        await waitFor(() => {
            screen.getByText('Edimbourg');
        });
    });
});
