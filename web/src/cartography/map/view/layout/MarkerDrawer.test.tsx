import React from 'react';
import {render, waitFor, screen} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";

describe('Marker Drawer', () => {
    test('it displays the place categories', async () => {
        render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: false
                }}
                displayMarkerAction={false}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByText('bar');
        screen.getByText('museum');
    });

    test('it displays the place name if the marker is added to the map', async () => {
        render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: true
                }}
                displayMarkerAction={false}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByText('Place name');
    });

    test('it displays an input text with the place name if the marker is not added to the map', async () => {
        render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: false
                }}
                displayMarkerAction={false}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByLabelText('marker-name');
    });

    test('it displays marker actions', async () => {
        render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: false
                }}
                displayMarkerAction={true}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByTestId('marker-action');
    });

    test('it displays add marker action if marker is not added to the map', async () => {
        render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: false
                }}
                displayMarkerAction={true}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByTestId('add-action');
    });
});
