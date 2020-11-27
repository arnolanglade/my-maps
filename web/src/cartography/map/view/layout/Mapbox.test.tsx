import React from 'react';
import {render} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import Mapbox from "./Mapbox";

describe('Mapbox', () => {
    test('Display a map', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.geocoderPlaceholder": "Find a place"
            }}>
                <Mapbox />
            </IntlProvider>
        );
    });
});
