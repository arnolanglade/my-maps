import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import AppBar from "./AppBar";

describe('Map App Bar', () => {
    test('it displays the map title', async () => {
        render(
            <AppBar
                title="Map title"
                openMapListDrawer={jest.fn()}
                openProfilePopover={jest.fn()}
            />
        );

        await waitFor(() => {
            screen.getByText('Map title');
        });
    });
});
