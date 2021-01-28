import React from 'react';
import {render, screen} from '@testing-library/react';
import MarkerIcon from "./MarkerIcon";

describe('Marker Icon', () => {
    test('it displays the marker icon if it belongs to the icon set', async () => {
        render(
            <MarkerIcon
                icon="bar"
                color="#FF0000"
                className="className"
                onClick={jest.fn()}
            />
        );

        expect(screen.getByTestId('icon')).toBeTruthy()
    });

    test('it displays nothing if the icon does not belong to the icon set', async () => {
        const { container } = render(
            <MarkerIcon
                icon="icon"
            />
        );

        expect(container).toBeEmpty()
    });
});
