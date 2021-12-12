import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import ResetPassword from "./ResetPassword";
import {HttpMock} from "../setupTests";

describe('Reset Password', () => {
    test('when users reset their password, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(201);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
                "identity.passwordHasBeenReset": "Your password has been reset.",
            }}>
                <MemoryRouter initialEntries={["/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4"]}>
                    <ResetPassword />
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
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/login");
            screen.getByText('Your password has been reset.');
        });
    });

    test('when form submission goes wrong, users stay on the account creation page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
                "formSubmissionError": "An error occurred, please try again.",
            }}>
                <MemoryRouter initialEntries={["/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4"]}>
                    <ResetPassword />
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
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4");
            screen.getByText('An error occurred, please try again.');
        });
    });

    test('when data submitted are invalid, users stay on the account creation page and form error are displayed', async () => {
        HttpMock.onPost().reply(function(config) {
            throw {
                response: {
                    status: 400,
                    data: {
                        errors: {
                            token: 'token error',
                            password: 'password error',
                            secondPassword: 'secondPassword error'
                        }
                    }
                }
            };
        });

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
            }}>
                <MemoryRouter initialEntries={["/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4"]}>
                    <ResetPassword />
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
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4");
            screen.getByText('token error');
            screen.getByText('password error');
            screen.getByText('secondPassword error');
        });
    });
});
