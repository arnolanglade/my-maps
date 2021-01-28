import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import AppBar from "./AppBar";
import {IntlProvider} from "react-intl";

describe('App Bar', () => {
    test('it displays the given page title', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AppBar
                    profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                    locale="en"
                    title="Page title"
                    onOpenMenu={jest.fn()}
                    onLogout={jest.fn()}
                    onLanguageSwitch={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.getByText('Page title')).toBeTruthy();
    });

    test('it hides the settings menu action by default', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AppBar
                    profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                    locale="en"
                    onOpenMenu={jest.fn()}
                    onLogout={jest.fn()}
                    onLanguageSwitch={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('open-settings')).toBeFalsy();
    });

    test('it displays the settings menu action', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AppBar
                    profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                    locale="en"
                    isOpenSettingsActionDisplayed={true}
                    onOpenMenu={jest.fn()}
                    onLogout={jest.fn()}
                    onLanguageSwitch={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('open-settings')).toBeTruthy();
    });

    test('it opens the profile popover to display profile', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AppBar
                    profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                    locale="en"
                    isOpenSettingsActionDisplayed={true}
                    onOpenMenu={jest.fn()}
                    onLogout={jest.fn()}
                    onLanguageSwitch={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));

        expect(screen.getByText('Pepito')).toBeTruthy();
        expect(screen.getByText('pepito@gmail.com')).toBeTruthy();
    });

    test('it highlights the change language button depending on the given locale', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AppBar
                    profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                    locale="en"
                    isOpenSettingsActionDisplayed={true}
                    onOpenMenu={jest.fn()}
                    onLogout={jest.fn()}
                    onLanguageSwitch={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));

        expect(screen.getByTestId('switch-locale-en-primary')).toBeTruthy();
    });
});
