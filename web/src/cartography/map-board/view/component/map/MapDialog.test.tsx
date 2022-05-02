import React from 'react';
import {fireEvent, render, waitFor, screen, act} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import MapDialog from "./MapDialog";
import {Map} from "../../../domain/map/map";
import {HttpMock} from "../../../../../setupTests";

describe('Map dialog', () => {
    test('when users create a map with valid data, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onGet('/cartographers').reply(200, []);
        const onSuccess = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "cartography.accessibleThroughLink": "Accessible through a link",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={Map.create()}
                    onFormSubmission={onSuccess}
                    onClose={jest.fn()}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Validate'));

        await waitFor(() => {
            expect(onSuccess).toHaveBeenCalled();
        });
    });

    test('when form submission goes wrong, the popin stays open and an error message is displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "cartography.accessibleThroughLink": "Accessible through a link",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "formSubmissionError": "An error occurred, please try again.",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={Map.create()}
                    onFormSubmission={(name: string, description: string) => {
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

        fireEvent.click(screen.getByText('Validate'));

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
                "cartography.accessibleThroughLink": "Accessible through a link",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={Map.create()}
                    onFormSubmission={(name: string, description: string) => {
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

        fireEvent.click(screen.getByText('Validate'));

        await waitFor(() => {
            expect(screen.getByText('name error')).toBeTruthy();
        });
    });

    test('it displays the model for creation purposes: title + map link should not be displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "cartography.accessibleThroughLink": "Accessible through a link",
                "cartography.clickToCopyUrl": "Click to copy the url",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={Map.create()}
                    onFormSubmission={jest.fn()}
                    onClose={jest.fn()}
                />
            </IntlProvider>
        );

        await waitFor(async () => {
            expect(screen.getByText('Create new map')).toBeTruthy();
            expect(screen.queryByText('Click to copy the url')).toBeFalsy();
        });
    });

    test('it displays the model for update purposes: title + map link should be displayed (the map is accessible through a link)', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: true,
            markers: [],
            tag: 'city'
        });

        render(
            <IntlProvider locale='en' messages={{
                "cartography.editMap": "Edit this map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "cartography.accessibleThroughLink": "Accessible through a link",
                "cartography.clickToCopyUrl": "Click to copy the url",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={map}
                    onFormSubmission={jest.fn()}
                    onClose={jest.fn()}
                />
            </IntlProvider>
        );

        await waitFor(async () => {
            expect(screen.getByText('Edit this map')).toBeTruthy();
            expect(screen.getByText('Click to copy the url')).toBeTruthy();
        });
    });

    test('it displays the model for update purposes: title + map link should be displayed (the map is not accessible through a link)', async () => {
        const map = new Map({
            mapId: 'mapId',
            owner: 'arn0',
            name: 'map name',
            description: 'description',
            cartographersAllowedToEditMap: ['billy'],
            accessibleThroughLink: false,
            markers: [],
            tag: 'city'
        });

        render(
            <IntlProvider locale='en' messages={{
                "cartography.editMap": "Edit this map",
                "cartography.cartographersAllowedToEditMap": "Cartographers allowed to edit the map",
                "cartography.addCartographer": "Add cartographer",
                "cartography.accessibleThroughLink": "Accessible through a link",
                "cartography.clickToCopyUrl": "Click to copy the url",
                "name": "Name",
                "description": "Description",
                "validate": "Validate",
                "cancel": "Cancel",
                "tags": "Tags",
                "travel": "Travel",
                "city": "City",
                "none": "None",
            }}>
                <MapDialog
                    map={map}
                    onFormSubmission={jest.fn()}
                    onClose={jest.fn()}
                />
            </IntlProvider>
        );

        await waitFor(async () => {
            expect(screen.queryByText('Click to copy the url')).toBeFalsy();
        });
    });
});
