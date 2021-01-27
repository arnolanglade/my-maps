import React from 'react';
import {render, screen} from '@testing-library/react';
import AppBar from "./AppBar";

describe('App Bar', () => {
    test('it displays the given page title', async () => {
        render(
            <AppBar
                title="Page title"
                onOpenMenuClick={jest.fn()}
                onOpenProfileClick={jest.fn()}
            />
        );

        expect(screen.getByText('Page title')).toBeTruthy();
    });

    test('it hides the settings menu action by default', async () => {
        render(
            <AppBar
                onOpenMenuClick={jest.fn()}
                onOpenProfileClick={jest.fn()}
            />
        );

        expect(screen.queryByTestId('open-settings-action')).toBeFalsy();
    });

    test('it displays the settings menu action', async () => {
        render(
            <AppBar
                isOpenSettingsActionDisplayed={true}
                onOpenMenuClick={jest.fn()}
                onOpenProfileClick={jest.fn()}
            />
        );

        expect(screen.queryByTestId('open-settings-action')).toBeTruthy();
    });
});
