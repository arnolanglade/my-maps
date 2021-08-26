import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import MapListDrawer from "./MapListDrawer";
import {MemoryRouter, Route} from "react-router-dom";

describe('Map List Drawer', () => {
    test('it displays the cartographer\'s maps list', async () => {
        HttpMock.onGet().reply(200, [
            {
                mapId: '4ab4f010-0a3d-49b1-acde-0a0ec9b93ee0',
                name: 'Bons plans Nantes',
                sharedWithYou: false,
                cartographersAllowedToEditMap: [],
            },
            {
                mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e',
                name: 'Bons plans Bordeaux',
                sharedWithYou: true,
                cartographersAllowedToEditMap: [],
            },
        ]);

        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapListEmpty": "You have not created a map yet",
                "cartography.sharedMapListEmpty": "No map has been shared with you!",
                "cartography.createFirstMap": "Create your first map",
                "cartography.yourMaps": "Your maps",
                "cartography.mapsSharedWithYou": "Maps shared with you"
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapListDrawer
                        isDrawerOpened={true}
                        refreshMapList={false}
                        onCreateMapButtonClick={jest.fn()}
                        onMapSelect={jest.fn()}
                        onDrawerClosed={jest.fn()}
                    />
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            screen.getByText('Bons plans Nantes');
        });
    });

    test('it displays a message when the cartographer does not have any map', async () => {
        HttpMock.onGet().reply(200, []);

        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapListEmpty": "You have not created a map yet",
                "cartography.sharedMapListEmpty": "No map has been shared with you!",
                "cartography.createFirstMap": "Create your first map",
                "cartography.yourMaps": "Your maps",
                "cartography.mapsSharedWithYou": "Maps shared with you"
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapListDrawer
                        isDrawerOpened={true}
                        refreshMapList={false}
                        onCreateMapButtonClick={jest.fn()}
                        onMapSelect={jest.fn()}
                        onDrawerClosed={jest.fn()}
                    />
                </MemoryRouter>
            </IntlProvider>
        );

        await waitFor(() => {
            screen.getByText('You have not created a map yet');
        });
    });

    test('it opens a map', async () => {
        HttpMock.onGet().reply(200, [
            {
                mapId: '4ab4f010-0a3d-49b1-acde-0a0ec9b93ee0',
                name: 'Bons plans Nantes',
                sharedWithYou: false,
                cartographersAllowedToEditMap: [],
            },
            {
                mapId: '06a4e859-af3f-4d93-9233-e10b92ba589e',
                name: 'Bons plans Bordeaux',
                sharedWithYou: false,
                cartographersAllowedToEditMap: [],
            },
        ]);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapListEmpty": "You have not created a map yet",
                "cartography.sharedMapListEmpty": "No map has been shared with you!",
                "cartography.createFirstMap": "Create your first map",
                "cartography.yourMaps": "Your maps",
                "cartography.mapsSharedWithYou": "Maps shared with you"
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <MapListDrawer
                        isDrawerOpened={true}
                        refreshMapList={false}
                        onCreateMapButtonClick={jest.fn()}
                        onMapSelect={jest.fn()}
                        onDrawerClosed={jest.fn()}
                    />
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
