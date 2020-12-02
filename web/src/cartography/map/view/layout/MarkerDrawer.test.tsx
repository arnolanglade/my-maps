import React from 'react';
import {render, waitFor} from '@testing-library/react';
import MarkerDrawer from "./MarkerDrawer";

describe('Marker Drawer', () => {
    test('it displays action button if a map has been selected', async () => {
        const { baseElement } = render(
            <MarkerDrawer
                marker={{
                    markerId: 'poi.432565463563',
                    icon: 'marker',
                    latitude: 23.43212,
                    longitude: 43.45432,
                    placeName: 'Place name',
                    placeAddress: 'Place address',
                    placeCategories: ['bar']
                }}
                mapId={'mapId'}
                closeDrawer={jest.fn()}
            />
        );

        await waitFor(() => {
            expect(baseElement).toMatchSnapshot();
        });
    });
});
