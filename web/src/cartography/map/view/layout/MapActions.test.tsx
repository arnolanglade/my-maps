import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import MapActions from "./MapActions";
import {IntlProvider} from "react-intl";

describe('Map actions', () => {
    test('it displays the map creation modal button', async () => {
        const onCreateMapDialogOpened = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "geocoderPlaceholder",
                "cartography.addMarker": "addMarker",
                "cartography.editMap": "editMap",
                "cartography.createMap": "createMap",
            }}>
                <MapActions
                    hideUpdateActions={true}
                    hideAllActions={false}
                    onCreateMapClick={onCreateMapDialogOpened}
                    onEditMapClick={jest.fn()}
                    onOpenMapGalleryClick={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('create-map'));
        expect(onCreateMapDialogOpened).toHaveBeenCalled();
    });

    test('it does not display the map edition button if the map is not editable', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "geocoderPlaceholder",
                "cartography.addMarker": "addMarker",
                "cartography.editMap": "editMap",
                "cartography.createMap": "createMap",
            }}>
                <MapActions
                    hideUpdateActions={true}
                    hideAllActions={false}
                    onCreateMapClick={jest.fn()}
                    onEditMapClick={jest.fn()}
                    onOpenMapGalleryClick={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('edit-map')).not.toBeInTheDocument();
    });

    test('it displays the map edition button if the map is editable', async () => {
        const onEditMapDialogOpened = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "geocoderPlaceholder",
                "cartography.addMarker": "addMarker",
                "cartography.editMap": "editMap",
                "cartography.createMap": "createMap",
            }}>
                <MapActions
                    hideUpdateActions={false}
                    hideAllActions={false}
                    onCreateMapClick={jest.fn()}
                    onEditMapClick={onEditMapDialogOpened}
                    onOpenMapGalleryClick={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('edit-map'));
        expect(onEditMapDialogOpened).toHaveBeenCalled();
    });
});
