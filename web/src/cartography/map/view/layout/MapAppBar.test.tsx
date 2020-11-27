import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import MapAppBar from "./MapAppBar";

describe('Map App Bar', () => {
    test('it displays the map title', async () => {
        render(
            <MapAppBar
                title="Map title"
                openDrawer={jest.fn()}
                openProfile={jest.fn()}
            />
        );

        await waitFor(() => {
            screen.getByText('Map title');
        });
    });
});
