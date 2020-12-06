import React from 'react';
import {render, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import Mapbox from "./Mapbox";

describe('Mapbox', () => {
    test('Display a map', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "Find a place"
            }}>
                <Mapbox
                    openMarkerDrawer={jest.fn()}
                    searchResultSelected={jest.fn()}
                    markers={[
                    {
                        markerId: '1',
                        icon: 'park',
                        latitude: 55.94684,
                        longitude: -3.19286,
                        placeName: 'GREYFRIARS KIRKYARD',
                        placeAddress: 'C\'est un restaurant cool',
                    },
                    {
                        markerId: '2',
                        icon: 'restaurant',
                        latitude: 55.9505080,
                        longitude: -3.1843266,
                        placeName: 'THE WORLD\'S END',
                        placeAddress: 'C\'est un restaurant cool',
                    },
                ]} />
            </IntlProvider>
        );
    });
});
