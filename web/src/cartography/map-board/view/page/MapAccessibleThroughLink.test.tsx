import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../application/i18n";
import {AuthContext} from "../../../../application/auth";
import {MemoryRouter, Route} from "react-router-dom";
import MapAccessibleThroughLink from "./MapAccessibleThroughLink";
import {HttpMock} from "../../../../setupTests";
import {aMapResponse} from "../../domain/map/map.test";

describe('Map Accessible Through Link', () => {
    test.skip('should open the marker category drawer', async () => {
        HttpMock.onGet('/maps/mapId/through-link').reply(200, aMapResponse());
        HttpMock.onGet('/categories').reply(200, []);

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => true,
                    }}>
                    <MemoryRouter initialEntries={["/maps/mapId"]}>
                        <Route exact path="/maps/:mapId">
                            <MapAccessibleThroughLink />
                        </Route>
                    </MemoryRouter>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        })

        fireEvent.click(screen.getByTestId('app-bar-menu-button'));

        expect(screen.getByText('Marker categories')).toBeVisible();
    });
});
