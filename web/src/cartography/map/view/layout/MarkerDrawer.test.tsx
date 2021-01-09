import React from 'react';
import {render, waitFor, screen} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";
import {IntlProvider} from "react-intl";

describe('Marker Drawer', () => {
    test('it displays the marker name and categories if the marker is added to the map', async () => {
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

        screen.getByText('Marker name');
        screen.getByText('bar');
        screen.getByText('museum');
    });

    test('it displays the marker name and categories if the marker is read only', async () => {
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

        screen.getByText('Marker name');
        screen.getByText('bar');
        screen.getByText('museum');
    });

    test('the marker is editable if it is not added to the map and it is not read only', async () => {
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

        screen.getByLabelText('marker-name');
        screen.getByLabelText('marker-categories');
    });

    test('it displays marker actions', async () => {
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

        screen.getByTestId('marker-action');
    });

    test('it displays add marker action if marker is not added to the map', async () => {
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

        screen.getByTestId('add-action');
    });
});
