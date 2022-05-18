import React from 'react';
import {fireEvent, render, waitFor, screen, within} from '@testing-library/react';
import MapListDrawer from "./MapListDrawer";
import {MemoryRouter, Route} from "react-router-dom";
import IntlProvider from "../../../../../application/i18n";
import {AuthContext} from "../../../../../application/auth";
import {aMap} from "../../../domain/map/map.test";

describe('Map List Drawer', () => {
    test('should not display tag chip when the map tag is none', async () => {
        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            maps={[aMap({tag: 'none'})]}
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
        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            maps={[
                                aMap({name: 'Bons plans Nantes', owner: 'arn0'}),
                                aMap({name: 'Bons plans Bordeaux', owner: 'laure',  cartographersAllowedToEditMap: ['arn0']}),
                            ]}
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                </MemoryRouter>
            </IntlProvider>
        );

        expect(within(screen.getByTestId('mapsSharedWithYouTab')).queryByText('Bons plans Bordeaux')).not.toBeInTheDocument();
        expect(within(screen.getByTestId('yourMapsTab')).getByText('Bons plans Nantes')).toBeInTheDocument();
    });

    test('should display the maps shared with you', async () => {
        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <AuthContext.Provider value={{
                        profile: {username: 'arn0', email: 'arn0@gmail.com', isAdmin: false},
                        logout: jest.fn(),
                        login: jest.fn(),
                    }}>
                        <MapListDrawer
                            maps={[
                                aMap({name: 'Bons plans Nantes', owner: 'arn0'}),
                                aMap({name: 'Bons plans Bordeaux', owner: 'laure',  cartographersAllowedToEditMap: ['arn0']}),
                            ]}
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </AuthContext.Provider>
                </MemoryRouter>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Maps shared with you'));

        expect(within(screen.getByTestId('yourMapsTab')).queryByText('Bons plans Nantes')).not.toBeInTheDocument();
        expect(within(screen.getByTestId('mapsSharedWithYouTab')).getByText('Bons plans Bordeaux')).toBeInTheDocument();
    });

    test('should display a message when the cartographer does not have any map', async () => {
        render(
            <IntlProvider>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapListDrawer
                        maps={[]}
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
                            maps={[aMap({mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e', name: 'Bons plans Bordeaux'})]}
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

        fireEvent.click(screen.getByText('Bons plans Bordeaux'));

        expect(testLocation.pathname).toBe("/maps/06a4e859-af3f-4d93-9233-e10b92ba589e");
    });
});
