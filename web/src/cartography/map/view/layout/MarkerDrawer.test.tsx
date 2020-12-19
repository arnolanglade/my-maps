import React from 'react';
import {render, waitFor, screen} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";

describe('Marker Drawer', () => {
    test('it displays the place categories', async () => {
        const { baseElement } = render(
            <MarkerDrawer
                markerToDisplay={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: false
                }}
                mapId={'mapId'}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByText('bar', );
        screen.getByText('museum');
    });

    test('it displays the place name if the marker is added to the map', async () => {
        const { baseElement } = render(
            <MarkerDrawer
                markerToDisplay={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar', 'museum'],
                    addedToMap: true
                }}
                mapId={'mapId'}
                closeDrawer={jest.fn()}
            />
        );

        screen.getByText('Place name');
    });
});
