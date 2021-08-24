import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import CreateMapDialog from "./CreateMapDialog";
import {Map} from "../../domain";

describe('Create a map dialog', () => {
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
            }}>
                <CreateMapDialog
                    map={Map.create()}
                    onFormSubmition={onSuccess}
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
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <CreateMapDialog
                    map={Map.create()}
                    onFormSubmition={(name: string, description: string) => {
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
            }}>
                <CreateMapDialog
                    map={Map.create()}
                    onFormSubmition={(name: string, description: string) => {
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
});
