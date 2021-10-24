import React from 'react';
import {act, render, screen, waitFor} from '@testing-library/react';
import MapGallery, {MediaGallery} from "./MapGallery";
import {MemoryRouter, Route} from "react-router-dom";
import IntlProvider from "../../../../application/i18n";
import {AuthContext} from "../../../../application/auth";

describe('Media gallery', () => {
    test('it displays a message when there is no media', () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mediaGalleryEmpty": "Your gallery is empty",
            }}>
                <MediaGallery media={[]} />
            </IntlProvider>
        );

        screen.getByText('Your gallery is empty');
    });
});

describe('Map gallery',() => {
    test('should not display the map gallery to simple cartographer', async () => {
        HttpMock.onGet('/maps').reply(200, []);

        let testLocation;
        render(
            <IntlProvider>
                <AuthContext.Provider value={{
                    logout: jest.fn(),
                    login: jest.fn(),
                    isPremiumCartographer: () => false,
                }}>
                    <MemoryRouter initialEntries={["/maps/4d352476-083b-43df-9675-6437a464d526/gallery"]}>
                        <MapGallery/>
                        <Route
                            path="*"
                            render={({history, location}) => {
                                testLocation = location;
                                return null;
                            }}
                        />
                    </MemoryRouter>
                </AuthContext.Provider>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/maps");
        });
    });
});