import React from 'react';
import {fireEvent, render, waitFor, screen, act} from '@testing-library/react';
import {MapActions} from "./MapActions";
import IntlProvider from "../../../../../application/i18n";
import {MapTitle} from "./MapTitle";
import {aMap} from "../../../domain/map/map.test";

describe('Map Title', () => {
    test('should display the name of the title', async () => {
        render(
            <IntlProvider>
                <MapTitle map={aMap({name: 'map name'})}/>
            </IntlProvider>
        );

        expect(screen.getByText('map name')).toBeInTheDocument();
    });

    test('should display the public icon when the map is accessible through a line', async () => {
        render(
            <IntlProvider>
                <MapTitle map={aMap({
                    name: 'map name',
                    accessibleThroughLink: true
                })}/>
            </IntlProvider>
        );

        expect(screen.getByTestId('public-icon')).toBeInTheDocument();
    });

    test('should display the private icon when the map is not accessible through a line', async () => {
        render(
            <IntlProvider>
                <MapTitle map={aMap({
                    name: 'map name',
                    accessibleThroughLink: false
                })}/>
            </IntlProvider>
        );

        expect(screen.getByTestId('private-icon')).toBeInTheDocument();
    });
});
