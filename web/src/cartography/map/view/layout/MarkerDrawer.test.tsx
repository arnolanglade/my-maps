import React from 'react';
import {render, screen} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";
import {IntlProvider} from "react-intl";

describe('Marker Drawer', () => {
    test('it displays marker information if marker edition mode is disabled', async () => {
        HttpMock.onGet('/categories').reply([]);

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
                        new MarkerClass({
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: true
                        })
                    }
                    isMarkerEditionModeEnabled={false}
                    categories={[{code: 'bar'}]}
                    onAddMarkerToMap={jest.fn()}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByText('Marker name')).toBeTruthy();
        expect(screen.queryByText('bar')).toBeTruthy();
        expect(screen.queryByText('museum')).toBeTruthy();

        expect(screen.queryByTestId('delete-action')).toBeTruthy();
        expect(screen.queryByTestId('update-action')).toBeTruthy();
    });

    test('it hides marker action if marker edition mode is disabled and the marker is not added to the map', async () => {
        HttpMock.onGet('/categories').reply([]);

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
                        new MarkerClass({
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: false
                        })
                    }
                    categories={[{code: 'bar'}]}
                    isMarkerEditionModeEnabled={false}
                    onAddMarkerToMap={jest.fn()}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument()
    });

    test('it displays the marker form if marker edition mode is enabled', async () => {
        HttpMock.onGet('/categories').reply([]);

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
                        new MarkerClass({
                            mapboxId: 'poi.432565463563',
                            icon: 'marker',
                            latitude: 23.43212,
                            longitude: 43.45432,
                            name: 'Marker name',
                            address: 'Marker address',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            addedToMap: false
                        })}
                    categories={[{code: 'bar'}]}
                    isMarkerEditionModeEnabled={true}
                    onSwitchMarkerEditionMode={jest.fn()}
                    onAddMarkerToMap={jest.fn()}
                    onDeleteMarkerFromMap={jest.fn()}
                    onEditMarkerOnMap={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByLabelText('marker-name')).toBeTruthy();
        expect(screen.queryByLabelText('categories-autocomplete')).toBeTruthy();

        expect(screen.queryByTestId('add-action')).toBeTruthy();
    });
});
