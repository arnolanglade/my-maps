import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import Login from "./Login";
import {HttpMock} from "../setupTests";

describe('Login', () => {
    test('when users successfully login they are redirected to the map page', async () => {
        HttpMock.onPost().reply(200);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "identity.forgotPassword": "Forgot password?",
                "identity.noAccountYet": "Don't have an account? Sign Up",
                "identity.buttonLogin": "Login",
                "login": "Page Title",
            }}>
                <MemoryRouter initialEntries={["/login"]}>
                    <Login />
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

        fireEvent.click(screen.getByText('Login'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/maps");
        });
    });

    test('when authentication fails users stays to the login page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);

        let testLocation;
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
                <MemoryRouter initialEntries={["/login"]}>
                    <Login />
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

        fireEvent.click(screen.getByText('Login'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/login");
            screen.getByText('Your e-mail or password seems to be wrong. Please, try again.');
        });
    });
});
