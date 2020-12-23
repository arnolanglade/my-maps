import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import RenameMapDialog from "./RenameMapDialog";

describe('Create a map', () => {
    test('when users create a map with valid data, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(201);

        const closeDialog = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapHaveBeenCreated": "Your map has been created.",
                "cartography.createNewMap": "Create new map",
                "name": "Name",
                "create": "Create",
                "cancel": "Cancel",
            }}>
                <RenameMapDialog
                    isCreateMapDialogOpen={true}
                    onSuccessMapCreation={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(closeDialog).toHaveBeenCalled();
            screen.getByText('Your map has been created.');
        });
    });

    test('when form submission goes wrong, the popin stays open and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);

        const closeDialog = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "name": "Name",
                "create": "Create",
                "cancel": "Cancel",
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <RenameMapDialog
                    isCreateMapDialogOpen={true}
                    onSuccessMapCreation={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(closeDialog).not.toHaveBeenCalled();
            screen.getByText('An error occurred, please try again.');
        });
    });

    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
        HttpMock.onPost().reply(function (config) {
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
        });

        const closeDialog = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "name": "Name",
                "create": "Create",
                "cancel": "Cancel",
            }}>
                <RenameMapDialog
                    isCreateMapDialogOpen={true}
                    onSuccessMapCreation={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            expect(closeDialog).not.toHaveBeenCalled();
            screen.getByText('name error');
        });
    });
});
