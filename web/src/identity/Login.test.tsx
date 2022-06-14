import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route, Router} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import Login from "./Login";
import {HttpMock} from "../setupTests";
import {createMemoryHistory} from "history";

describe('Login', () => {
    test('when users successfully login they are redirected to the map page', async () => {
        HttpMock.onPost().reply(200);
        const history = createMemoryHistory();
        history.push('/login');

        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "identity.forgotPassword": "Forgot password?",
                "identity.noAccountYet": "Don't have an account? Sign Up",
                "identity.buttonLogin": "Login",
                "login": "Page Title",
            }}>
                <Router location={history.location} navigator={history}>
                    <Login />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Login'));

        await waitFor(() => expect(history.location.pathname).toBe("/maps"));
    });

    test('when authentication fails users stays to the login page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);
        const history = createMemoryHistory();
        history.push('/login');

        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "identity.forgotPassword": "Forgot password?",
                "identity.noAccountYet": "Don't have an account? Sign Up",
                "identity.buttonLogin": "Login",
                "login": "Page Title",
                "identity.loginError": "Your e-mail or password seems to be wrong. Please, try again.",
            }}>
                <Router location={history.location} navigator={history}>
                    <Login />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Login'));

        await waitFor(() => expect(screen.getByText('Your e-mail or password seems to be wrong. Please, try again.')).toBeInTheDocument());
        expect(history.location.pathname).toBe("/login");
    });
});
