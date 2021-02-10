import React from 'react';
import {render, screen} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";
import {IntlProvider} from "react-intl";
import {Marker} from "../../domain";

describe('Marker Drawer', () => {
    test('it displays marker information if marker edition mode is disabled', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
                "cartography.sendForm": "Validate your changes",
                "cartography.addMarker": "Add this marker on the map",
                "cartography.deleteMarker": "Delete this marker from the map",
                "cartography.updateMarker": "Update marker",
            }}>
                <MarkerDrawer
                    marker={
                        new Marker({
                            markerId: 'markerId',
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            color: '#FFF',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: true
                        })
                    }
                    isMarkerEditionModeEnabled={false}
                    onAddMarkerToMap={jest.fn()}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                    onMarkerUpdate={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByText('Marker name')).toBeTruthy();
        expect(screen.queryByText('bar')).toBeTruthy();
        expect(screen.queryByText('museum')).toBeTruthy();
        expect(screen.queryByText('Marker address')).toBeTruthy();

        expect(screen.queryByTestId('delete-action')).toBeTruthy();
        expect(screen.queryByTestId('update-action')).toBeTruthy();
    });

    test('it hides marker action if marker edition mode is disabled and the marker is not added to the map', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
                "cartography.sendForm": "Validate your changes",
                "cartography.addMarker": "Add this marker on the map",
                "cartography.deleteMarker": "Delete this marker from the map",
                "cartography.updateMarker": "Update marker",
            }}>
                <MarkerDrawer
                    marker={
                        new Marker({
                            markerId: 'markerId',
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            color: '#FFF',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: false
                        })
                    }
                    isMarkerEditionModeEnabled={false}
                    onAddMarkerToMap={jest.fn()}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                    onMarkerUpdate={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument()
    });

    test('it displays the marker form if marker edition mode is enabled', async () => {
        HttpMock.onGet('/categories').reply(200);

        render(
            <IntlProvider locale='en' messages={{
                "address": "Address",
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
                "cartography.sendForm": "Validate your changes",
                "cartography.addMarker": "Add this marker on the map",
                "cartography.deleteMarker": "Delete this marker from the map",
                "cartography.updateMarker": "Update marker",
            }}>
                <MarkerDrawer
                    marker={
                        new Marker({
                            markerId: 'markerId',
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            color: '#FFF',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: false
                        })}
                    isMarkerEditionModeEnabled={true}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onAddMarkerToMap={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                    onMarkerUpdate={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByLabelText('marker-name')).toBeTruthy();
        expect(screen.queryByLabelText('marker-address')).toBeTruthy();
        expect(screen.queryByLabelText('categories-autocomplete')).toBeTruthy();
        expect(screen.queryByTestId('add-action')).toBeTruthy();

        expect(screen.queryByText('Marker address')).toBeTruthy();
    });
});
