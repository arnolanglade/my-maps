import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import RenameMapDialog from "./RenameMapDialog";

describe('Rename a map dialog', () => {
    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.renameMap": "Rename new map",
                "name": "Name",
                "description": "Description",
                "rename": "Rename",
                "cancel": "Cancel",
            }}>
                <RenameMapDialog
                    map={{
                        mapId: 'mapId',
                        name: 'name',
                        description: 'description',
                    }}
                    onRenamingFormSubmit={() => {
                        return {
                            name: 'name error',
                            description: 'description error',
                        }
                    }}
                    closeDialog={jest.fn()}
                />
                <ToastContainer
                    position="bottom-right"
                    pauseOnFocusLoss
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Rename'));

        await waitFor(() => {
            screen.getByText('name error');
            screen.getByText('description error');
        });
    });
});
