import React from 'react';
import {fireEvent, render, waitFor, screen, within} from '@testing-library/react';
import MapListDrawer from "./MapListDrawer";
import {MemoryRouter, Route} from "react-router-dom";
import IntlProvider from "../../../../../application/i18n";
import {AuthContext} from "../../../../../application/auth";
import {HttpMock} from "../../../../../setupTests";

describe('Map List Drawer', () => {
    test('should not display tag chip when the map tag is none', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: '4ab4f010-0a3d-49b1-acde-0a0ec9b93ee0',
                name: 'Bons plans Nantes',
                owner: 'arn0',
                cartographersAllowedToEditMap: ['laure'],
                tag: 'none'
            },
        ]);

        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(within(screen.getByTestId('yourMapsTab')).queryByText('None')).not.toBeInTheDocument();
        });
    });

    test('should display your maps', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: '4ab4f010-0a3d-49b1-acde-0a0ec9b93ee0',
                name: 'Bons plans Nantes',
                owner: 'arn0',
                cartographersAllowedToEditMap: ['laure'],
                tag: 'city'
            },
            {
                mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e',
                name: 'Bons plans Bordeaux',
                owner: 'laure',
                cartographersAllowedToEditMap: [],
                tag: 'city'
            },
        ]);

        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(within(screen.getByTestId('yourMapsTab')).getByText('Bons plans Nantes')).toBeInTheDocument();
            expect(within(screen.getByTestId('yourMapsTab')).getByText('laure')).toBeInTheDocument();
            expect(within(screen.getByTestId('yourMapsTab')).getByText('City')).toBeInTheDocument();

            expect(within(screen.getByTestId('mapsSharedWithYouTab')).queryByText('Bons plans Bordeaux')).not.toBeInTheDocument();
        });
    });

    test('should display the maps shared with you', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: '4ab4f010-0a3d-49b1-acde-0a0ec9b93ee0',
                name: 'Bons plans Nantes',
                owner: 'arn0',
                cartographersAllowedToEditMap: [],
                tag: 'city',
            },
            {
                mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e',
                name: 'Bons plans Bordeaux',
                owner: 'laure',
                cartographersAllowedToEditMap: ['arn0'],
                tag: 'travel',
            },
        ]);

        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                </MemoryRouter>
            </IntlProvider>
        );


        await waitFor(() => {
            fireEvent.click(screen.getByText('Maps shared with you'));

            expect(within(screen.getByTestId('yourMapsTab')).queryByText('Bons plans Nantes')).not.toBeInTheDocument();
            expect(within(screen.getByTestId('yourMapsTab')).queryByText('arn0')).not.toBeInTheDocument();
            expect(within(screen.getByTestId('yourMapsTab')).queryByText('Travel')).not.toBeInTheDocument();

            expect(within(screen.getByTestId('mapsSharedWithYouTab')).queryByText('Bons plans Bordeaux')).toBeInTheDocument();
        });
    });

    test('should display a message when the cartographer does not have any map', async () => {
        HttpMock.onGet('/maps').reply(200, []);

        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapListDrawer
                        isDrawerOpened={true}
                        refreshMapList={false}
                        onCreateMapButtonClick={jest.fn()}
                        onMapSelect={jest.fn()}
                        onDrawerClose={jest.fn()}
                    />
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            screen.getByText('You have not created any map yet!');
        });
    });

    test('should open a map', async () => {
        HttpMock.onGet('/maps').reply(200, [
            {
                mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e',
                name: 'Bons plans Bordeaux',
                owner: 'arn0',
                cartographersAllowedToEditMap: [],
                tag: 'city'
            },
        ]);

        let testLocation;
        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                    <Route
                        path="*"
                        render={({history, location}) => {
                            testLocation = location;
                            return null;
                        }}
                    />
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            fireEvent.click(screen.getByText('Bons plans Bordeaux'));

            expect(testLocation.pathname).toBe("/maps/06a4e859-af3f-4d93-9233-e10b92ba589e");
        });
    });
});
