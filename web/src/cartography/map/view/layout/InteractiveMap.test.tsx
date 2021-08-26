import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import InteractiveMap from "./InteractiveMap";
import {IntlProvider} from "react-intl";

describe('Interactive Map', () => {
    test('it displays the map creation modal button', async () => {
        const onCreateMapDialogOpened = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "geocoderPlaceholder",
                "cartography.addMarker": "addMarker",
                "cartography.editMap": "editMap",
                "cartography.createMap": "createMap",
            }}>
                <InteractiveMap
                    mapViewport={{}}
                    isMapPropertiesEditable={false}
                    isOnlyModeEnable={false}
                    onMarkerDraggedToNewLocation={jest.fn()}
                    onMarkerClick={jest.fn()}
                    onSearchResultSelected={jest.fn()}
                    onSearchResultCleared={jest.fn()}
                    onViewportChange={jest.fn()}
                    isDraggableMarker={jest.fn()}
                    onCreateMapDialogOpened={onCreateMapDialogOpened}
                    onEditMapDialogOpened={jest.fn()}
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
                <InteractiveMap
                    mapViewport={{}}
                    isMapPropertiesEditable={false}
                    isOnlyModeEnable={false}
                    onMarkerDraggedToNewLocation={jest.fn()}
                    onMarkerClick={jest.fn()}
                    onSearchResultSelected={jest.fn()}
                    onSearchResultCleared={jest.fn()}
                    onViewportChange={jest.fn()}
                    isDraggableMarker={jest.fn()}
                    onCreateMapDialogOpened={jest.fn()}
                    onEditMapDialogOpened={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('edit-map')).toBeNull();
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
                <InteractiveMap
                    mapViewport={{}}
                    isMapPropertiesEditable={true}
                    isOnlyModeEnable={false}
                    onMarkerDraggedToNewLocation={jest.fn()}
                    onMarkerClick={jest.fn()}
                    onSearchResultSelected={jest.fn()}
                    onSearchResultCleared={jest.fn()}
                    onViewportChange={jest.fn()}
                    isDraggableMarker={jest.fn()}
                    onCreateMapDialogOpened={jest.fn()}
                    onEditMapDialogOpened={onEditMapDialogOpened}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('edit-map'));
        expect(onEditMapDialogOpened).toHaveBeenCalled();
    });
});
