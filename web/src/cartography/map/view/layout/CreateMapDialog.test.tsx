import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import CreateMapDialog from "./CreateMapDialog";

describe('Create a map', () => {
    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.createNewMap": "Create new map",
                "name": "Name",
                "create": "Create",
                "cancel": "Cancel",
            }}>
                <CreateMapDialog
                    isCreateMapDialogOpen={true}
                    onCreationFormSubmit={() => {
                        return {
                            name: 'name error',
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

        fireEvent.click(screen.getByText('Create'));

        await waitFor(() => {
            screen.getByText('name error');
        });
    });
});
