import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../application/i18n";
import {AuthContext} from "../../../../application/auth";
import {Route, Router} from "react-router-dom";
import MapAccessibleThroughLink from "./MapAccessibleThroughLink";
import {HttpMock} from "../../../../setupTests";
import {aMapResponse} from "../../domain/map/map.test";
import {createMemoryHistory} from "history";

describe('Map Accessible Through Link', () => {
    test.skip('should open the marker category drawer', async () => {
        HttpMock.onGet('/maps/mapId/through-link').reply(200, aMapResponse());
        HttpMock.onGet('/categories').reply(200, []);
        const history = createMemoryHistory();
        history.push('/maps/mapId');

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => true,
                    }}>
                        <Router location={history.location} navigator={history}>
                            <Route exact path="/maps/:mapId">
                                <MapAccessibleThroughLink />
                            </Route>
                        </Router>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        })

        fireEvent.click(screen.getByTestId('app-bar-menu-button'));

        expect(screen.getByText('Marker categories')).toBeVisible();
    });
});
