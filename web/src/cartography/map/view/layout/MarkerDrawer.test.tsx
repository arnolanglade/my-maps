import React from 'react';
import {render, waitFor, screen, fireEvent} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";
import {IntlProvider} from "react-intl";

describe('Marker Drawer', () => {
    test('it displays marker information and action when a marker is added to a map', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
            }}>
                <MarkerDrawer
                    marker={{
                        markerId: 'poi.432565463563',
                        icon: 'marker',
                        latitude: 23.43212,
                        longitude: 43.45432,
                        name: 'Marker name',
                        address: 'Marker address',
                        categories: ['bar', 'museum'],
                        addedToMap: true
                    }}
                    readOnly={false}
                    addMarkerToMap={jest.fn()}
                    deleteMarkerFromMap={jest.fn()}
                    closeDrawer={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByText('Marker name')).toBeTruthy();
        expect(screen.queryByText('bar')).toBeTruthy();
        expect(screen.queryByText('museum')).toBeTruthy();

        expect(screen.queryByTestId('delete-action')).toBeTruthy();
        expect(screen.queryByTestId('update-action')).toBeTruthy();
    });

    test('it hides marker action when a marker is read only', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
            }}>
                <MarkerDrawer
                    marker={{
                        markerId: 'poi.432565463563',
                        icon: 'marker',
                        latitude: 23.43212,
                        longitude: 43.45432,
                        name: 'Marker name',
                        address: 'Marker address',
                        categories: ['bar', 'museum'],
                        addedToMap: false
                    }}
                    readOnly={true}
                    addMarkerToMap={jest.fn()}
                    deleteMarkerFromMap={jest.fn()}
                    closeDrawer={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument()
    });

    test('it displays the marker form when a marker is not added to the map', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
            }}>
                <MarkerDrawer
                    marker={{
                        markerId: 'poi.432565463563',
                        icon: 'marker',
                        latitude: 23.43212,
                        longitude: 43.45432,
                        name: 'Marker name',
                        address: 'Marker address',
                        categories: ['bar', 'museum'],
                        addedToMap: false
                    }}
                    readOnly={false}
                    addMarkerToMap={jest.fn()}
                    deleteMarkerFromMap={jest.fn()}
                    closeDrawer={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByLabelText('marker-name')).toBeTruthy();
        expect(screen.queryByLabelText('marker-categories')).toBeTruthy();

        expect(screen.queryByTestId('add-action')).toBeTruthy();
    });

    test('it displays the marker form when after clicking on the edit marker button', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.categories": "Categories",
                "cartography.addCategoriesToMarker": "Add categories to your marker",
            }}>
                <MarkerDrawer
                    marker={{
                        markerId: 'poi.432565463563',
                        icon: 'marker',
                        latitude: 23.43212,
                        longitude: 43.45432,
                        name: 'Marker name',
                        address: 'Marker address',
                        categories: ['bar', 'museum'],
                        addedToMap: true
                    }}
                    readOnly={false}
                    addMarkerToMap={jest.fn()}
                    deleteMarkerFromMap={jest.fn()}
                    closeDrawer={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('update-action'));

        expect(screen.queryByTestId('update-action')).toBeTruthy();
        expect(screen.queryByLabelText('marker-name')).toBeTruthy();
        expect(screen.queryByLabelText('marker-categories')).toBeTruthy();
    });
});
