import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import CreateMapDialog from "./CreateMapDialog";
import {Map, Marker} from "../../domain";

describe('Create a map dialog', () => {
    test('when users create a map with valid data, they are redirected to the login page and a success message is displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapHaveBeenCreated": "Your map has been created.",
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "name": "Name",
                "description": "Description",
                "create": "Create",
                "cancel": "Cancel",
            }}>
                <CreateMapDialog
                    map={new Map({
                        mapId: 'mapId',
                        name: 'map name',
                        description: 'description',
                        cartographersAllowedToEditMap: [],
                        markers: []
                    })}
                    onCreationFormSubmit={jest.fn()}
                    onClose={jest.fn()}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(screen.getByText('Your map has been created.')).toBeTruthy();
        });
    });

    test('when form submission goes wrong, the popin stays open and an error message is displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "name": "Name",
                "description": "Description",
                "create": "Create",
                "cancel": "Cancel",
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <CreateMapDialog
                    map={new Map({
                        mapId: 'mapId',
                        name: 'map name',
                        description: 'description',
                        cartographersAllowedToEditMap: [],
                        markers: []
                    })}
                    onCreationFormSubmit={(name: string, description: string) => {
                        throw {
                            response: {
                                status: 500,
                            }
                        };
                    }}
                    onClose={jest.fn()}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(screen.getByText('An error occurred, please try again.')).toBeTruthy();
        });
    });

    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "name": "Name",
                "description": "Description",
                "create": "Create",
                "cancel": "Cancel",
            }}>
                <CreateMapDialog
                    map={new Map({
                        mapId: 'mapId',
                        name: 'map name',
                        description: 'description',
                        cartographersAllowedToEditMap: [],
                        markers: []
                    })}
                    onCreationFormSubmit={(name: string, description: string) => {
                        throw {
                            response: {
                                status: 400,
                                data: {
                                    errors: {
                                        name: 'name error',
                                    }
                                }
                            }
                        };
                    }}
                    onClose={jest.fn()}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(screen.getByText('name error')).toBeTruthy();
        });
    });
});
