import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import RenameMapDialog from "./RenameMapDialog";

describe('Rename a map', () => {
    test('when users rename a map with valid data, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(200);

        const closeDialog = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mapHaveBeenRenamed": "Your map has been renamed.",
                "cartography.renameMap": "Rename new map",
                "name": "Name",
                "rename": "Rename",
                "cancel": "Cancel",
            }}>
                <RenameMapDialog
                    map={{
                        mapId: 'mapId',
                        name: 'name',
                    }}
                    isRenameMapDialogOpen={true}
                    onSuccessMapRenaming={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Rename'));

        await waitFor(() => {
            expect(closeDialog).toHaveBeenCalled();
            screen.getByText('Your map has been renamed.');
        });
    });

    test('when form submission goes wrong, the popin stays open and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);

        const closeDialog = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.renameMap": "Rename new map",
                "name": "Name",
                "rename": "Rename",
                "cancel": "Cancel",
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <RenameMapDialog
                    map={{
                        mapId: 'mapId',
                        name: 'name',
                    }}
                    isRenameMapDialogOpen={true}
                    onSuccessMapRenaming={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Rename'));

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
                "cartography.renameMap": "Rename new map",
                "name": "Name",
                "rename": "Rename",
                "cancel": "Cancel",
            }}>
                <RenameMapDialog
                    map={{
                        mapId: 'mapId',
                        name: 'name',
                    }}
                    isRenameMapDialogOpen={true}
                    onSuccessMapRenaming={jest.fn()}
                    closeDialog={closeDialog}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Rename'));

        await waitFor(() => {
            expect(closeDialog).not.toHaveBeenCalled();
            screen.getByText('name error');
        });
    });
});
