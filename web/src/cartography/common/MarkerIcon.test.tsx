import React from 'react';
import {render, screen} from '@testing-library/react';
import {MarkerIcon, iconSet} from "./MarkerIcon";

describe('Marker Icon commponent', () => {
    test('it displays the marker icon if it belongs to the icon set', async () => {
        render(
            <MarkerIcon
                icon="bar"
                color="#FF0000"
                className="className"
                onClick={jest.fn()}
            />
        );

        expect(screen.getByTestId('icon-bar')).toBeTruthy()
    });

    test('it displays nothing if the icon does not belong to the icon set', async () => {
        const {markerIcon} = render(
            <MarkerIcon
                icon="icon"
            />
        );

        expect(markerIcon).toBeUndefined()
    });
});

describe('Icon Set', () => {
    test('it gets the first marker icon from a list of potential icon codes', async () => {
        expect(
            iconSet.matchFirstIconCode(
                [
                    'cat1',
                    'cat2',
                    'bar',
                    'museum',
                ]
            )
        ).toEqual('bar');
    });

    test('it returns the default icon if none of the given icon code match an icon', async () => {
        expect(
            iconSet.matchFirstIconCode(
                [
                    'cat1',
                    'cat2',
                ]
            )
        ).toEqual('marker');
    });

    test('it checks if an icon belongs to the icon set', async () => {
        expect(iconSet.belongToIconSet('cat1')).toEqual(false);
        expect(iconSet.belongToIconSet('bank')).toEqual(true);
    });
});
