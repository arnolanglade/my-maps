import React from 'react';
import {act, render, screen} from '@testing-library/react';
import MapBoard from "./MapBoard";
import IntlProvider from "../../../../application/i18n";
import {AuthContext} from "../../../../application/auth";
import {Route, Router, Routes} from "react-router-dom";
import {HttpMock} from "../../../../setupTests";
import {aMapResponse} from "../../domain/map/map.test";
import {createMemoryHistory} from "history";

describe('Map edition view', () => {
    test('should display the map gallery button to premium cartographer', async () => {
        HttpMock.onGet('/maps').reply(200, []);
        HttpMock.onGet('/categories').reply(200, []);
        HttpMock.onGet('/maps/4d352476-083b-43df-9675-6437a464d526').reply(200, aMapResponse());
        const history = createMemoryHistory();
        history.push('/maps/4d352476-083b-43df-9675-6437a464d526');

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => true,
                    }}>
                        <Router location={history.location} navigator={history}>
                            <Routes>
                                <Route path="/maps/:mapId" element={<MapBoard />}/>
                            </Routes>
                        </Router>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        });

        expect(screen.getByTestId('map-gallery')).toBeInTheDocument();
    });

    test('should not display the map gallery button to simple cartographer', async () => {
        HttpMock.onGet('/maps').reply(200, []);
        HttpMock.onGet('/categories').reply(200, []);
        HttpMock.onGet('/maps/4d352476-083b-43df-9675-6437a464d526').reply(200, aMapResponse());
        const history = createMemoryHistory();
        history.push('/maps/4d352476-083b-43df-9675-6437a464d526');

        await act(async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        logout: jest.fn(),
                        login: jest.fn(),
                        isPremiumCartographer: () => false,
                    }}>
                        <Router location={history.location} navigator={history}>
                            <Routes>
                                <Route path="/maps/:mapId" element={<MapBoard />}/>
                            </Routes>
                        </Router>
                    </AuthContext.Provider>
                </IntlProvider>
            )
        });

        expect(screen.queryByTestId('map-gallery')).not.toBeInTheDocument();
    });
});
