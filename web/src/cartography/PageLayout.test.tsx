import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import PageLayout from "./PageLayout";
import AuthProvider from "../application/auth";

describe('Page layout', () => {
    test('when a user logs out he is redirected to the login page', async () => {
        HttpMock.onGet('/cartographers/profile').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com',
            isAdmin: false
        });

        HttpMock.onPost().reply(200);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthProvider>
                    <MemoryRouter initialEntries={["/maps"]}>
                        <PageLayout onOpenMenu={jest.fn()}>
                            <div>
                                App content
                            </div>
                        </PageLayout>
                        <Route
                            path="*"
                            render={({history, location}) => {
                                testLocation = location;
                                return null;
                            }}
                        />
                    </MemoryRouter>
                </AuthProvider>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));
        fireEvent.click(screen.getByText('Logout'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/login");
        });
    });

    test('if logout fails a message is displayed to the user and the user stays on the same page', async () => {
        HttpMock.onGet('/cartographers/profile').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com',
            isAdmin: false
        });

        HttpMock.onPost().reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <AuthProvider>
                    <MemoryRouter initialEntries={["/maps"]}>
                        <PageLayout onOpenMenu={jest.fn()}>
                            <div>
                                App content
                            </div>
                        </PageLayout>
                        <ToastContainer
                            position="bottom-right"
                            pauseOnFocusLoss
                        />
                        <Route
                            path="*"
                            render={({history, location}) => {
                                testLocation = location;
                                return null;
                            }}
                        />
                    </MemoryRouter>
                </AuthProvider>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));
        fireEvent.click(screen.getByText('Logout'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/maps");
            expect(screen.getByText('An error occurred, please try again.')).toBeTruthy();
        });
    });

    test('it displays the profile information', async () => {
        HttpMock.onGet('/cartographers/profile').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com',
            isAdmin: false
        });

        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthProvider>
                    <PageLayout onOpenMenu={jest.fn()}>
                        <div>
                            App content
                        </div>
                    </PageLayout>
                </AuthProvider>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));

        await waitFor(() => {
            expect(screen.getByText('Pepito')).toBeTruthy();
            expect(screen.getByText('pepito@gmail.com')).toBeTruthy();
        });
    });

    test('it displays settings edit if the cartographer is an administrator', async () => {
        HttpMock.onGet('/cartographers/profile').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com',
            isAdmin: true
        });

        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthProvider>
                    <PageLayout onOpenMenu={jest.fn()}>
                        <div>
                            App content
                        </div>
                    </PageLayout>
                </AuthProvider>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(screen.queryByTestId('open-settings')).toBeTruthy();
        });
    });
});
