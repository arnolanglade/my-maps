import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import {PageLayout} from "./PageLayout";
import {AuthContext} from "../../application/auth";
import {HttpMock} from "../../setupTests";

describe('Page layout', () => {
    test('when a user logs out he is redirected to the login page', async () => {
        HttpMock.onPost('/logout').reply(200);
        const logout = jest.fn()

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthContext.Provider value={{
                    profile: {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: false},
                    logout: logout,
                    login: jest.fn(),
                }}>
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
                </AuthContext.Provider>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));
        fireEvent.click(screen.getByText('Logout'));

        await waitFor(() => {
            expect(logout).toHaveBeenCalled();
            expect(testLocation.pathname).toBe("/login");
        });
    });

    test('if logout fails a message is displayed to the user and the user stays on the same page', async () => {
        HttpMock.onPost('/logout').reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
                "formSubmissionError": "An error occurred, please try again.",
            }}>
                <AuthContext.Provider value={{
                    profile: {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: false},
                    login: jest.fn(),
                }}>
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
                </AuthContext.Provider>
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
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthContext.Provider value={{
                    profile: {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: false},
                    login: jest.fn(),
                }}>
                    <PageLayout onOpenMenu={jest.fn()}>
                        <div>
                            App content
                        </div>
                    </PageLayout>
                </AuthContext.Provider>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('open-profile'));

        await waitFor(() => {
            expect(screen.getByText('Pepito')).toBeTruthy();
            expect(screen.getByText('pepito@gmail.com')).toBeTruthy();
        });
    });

    test('it displays settings edit if the cartographer is an administrator', async () => {
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <AuthContext.Provider value={{
                    profile: {username: 'Pepito', email: 'pepito@gmail.com', isAdmin: true},
                    login: jest.fn(),
                }}>
                    <PageLayout onOpenMenu={jest.fn()}>
                        <div>
                            App content
                        </div>
                    </PageLayout>
                </AuthContext.Provider>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(screen.queryByTestId('open-settings')).toBeTruthy();
        });
    });
});
