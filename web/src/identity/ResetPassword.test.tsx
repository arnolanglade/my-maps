import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route, Router} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import ResetPassword from "./ResetPassword";
import {HttpMock} from "../setupTests";
import {createMemoryHistory} from "history";

describe('Reset Password', () => {
    test('when users reset their password, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(201);
        const history = createMemoryHistory();
        history.push('/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4');

        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
                "identity.passwordHasBeenReset": "Your password has been reset.",
            }}>
                <Router location={history.location} navigator={history}>
                    <ResetPassword />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => expect(screen.getByText('Your password has been reset.')).toBeInTheDocument());
        expect(history.location.pathname).toBe("/login");
    });

    test('when form submission goes wrong, users stay on the account creation page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);
        const history = createMemoryHistory();
        history.push('/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4');

        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
                "formSubmissionError": "An error occurred, please try again.",
            }}>
                <Router location={history.location} navigator={history}>
                    <ResetPassword />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => expect(screen.getByText('An error occurred, please try again.')).toBeInTheDocument());
        expect(history.location.pathname).toBe("/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4");
    });

    test('when data submitted are invalid, users stay on the account creation page and form error are displayed', async () => {
        HttpMock.onPost().reply((config) => {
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
        const history = createMemoryHistory();
        history.push('/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4');

        render(
            <IntlProvider locale='en' messages={{
                "password": "Password",
                "secondPassword": "Confirm your password",
                "identity.resetPassword": "From Title",
                "identity.buttonResetPassword": "Reset password",
            }}>
                <Router location={history.location} navigator={history}>
                    <ResetPassword />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => expect(screen.getByText('token error')).toBeInTheDocument());
        expect(screen.getByText('password error')).toBeInTheDocument();
        expect(screen.getByText('secondPassword error')).toBeInTheDocument();
        expect(history.location.pathname).toBe("/accounts/reset-password/a66db452-b0dd-4b00-b470-98d87beb74b4");
    });
});
