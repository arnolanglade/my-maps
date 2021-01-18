import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import RenameMapDialog from "./RenameMapDialog";

describe('Rename a map', () => {
    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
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
                    onRenamingFormSubmit={() => {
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

        fireEvent.click(screen.getByText('Rename'));

        await waitFor(() => {
            screen.getByText('name error');
        });
    });
});
