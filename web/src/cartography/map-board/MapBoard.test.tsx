import React from 'react';
import {act, render, screen} from '@testing-library/react';
import MapBoard from "./MapBoard";
import IntlProvider from "../../application/i18n";
import {AuthContext} from "../../application/auth";
import {MemoryRouter, Route} from "react-router-dom";
import {HttpMock} from "../../setupTests";

describe('Map edition view', () => {
    test('should display the map gallery button to premium cartographer', async () => {
        HttpMock.onGet('/maps').reply(200, []);
        HttpMock.onGet('/categories').reply(200, []);
        HttpMock.onGet('/maps/4d352476-083b-43df-9675-6437a464d526').reply(200, {
            markers: [],
            markerCategories: [],
        });

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => true,
                    }}>
                        <MemoryRouter initialEntries={["/maps/4d352476-083b-43df-9675-6437a464d526"]}>
                            <Route exact path="/maps/:mapId" component={MapBoard}/>
                        </MemoryRouter>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        });

        expect(screen.getByTestId('map-gallery')).toBeInTheDocument();
    });

    test('should not display the map gallery button to simple cartographer', async () => {
        HttpMock.onGet('/maps').reply(200, []);
        HttpMock.onGet('/categories').reply(200, []);
        HttpMock.onGet('/maps/4d352476-083b-43df-9675-6437a464d526').reply(200, {
            markerCategories: [],
            markers: [],
        });

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => false,
                    }}>
                        <MemoryRouter initialEntries={["/maps/4d352476-083b-43df-9675-6437a464d526"]}>
                            <Route exact path="/maps/:mapId" component={MapBoard}/>
                        </MemoryRouter>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        });

        expect(screen.queryByTestId('map-gallery')).not.toBeInTheDocument();
    });
});
