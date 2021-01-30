import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {ToastContainer} from "react-toastify";
import EditMapDialog from "./EditMapDialog";
import {MapClass} from "../../domain";

describe('Edit a map dialog', () => {
    test('when data submitted are invalid, the popin stays open and form error are displayed', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.editMap": "Edit map",
                "name": "Name",
                "description": "Description",
                "edit": "Edit",
                "cancel": "Cancel",
            }}>
                <EditMapDialog
                    map={
                        new MapClass({
                            mapId: 'mapId',
                            name: 'name',
                            description: 'description',
                            markers: []
                        })
                    }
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

        fireEvent.click(screen.getByText('Edit'));

        await waitFor(() => {
            screen.getByText('name error');
            screen.getByText('description error');
        });
    });
});
