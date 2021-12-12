import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import CreateAccount from "./CreateAccount";
import {HttpMock} from "../setupTests";

describe('Create an account', () => {
    test('when users create an account with valid data, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(201);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "secondPassword": "Confirm your password",
                "email": "Email Address",
                "identity.createAccount": "From Title",
                "identity.buttonCreateAccount": "Create your account",
                "identity.accountHaveBeenCreated": "Your account has been created.",
            }}>
                <MemoryRouter initialEntries={["/account/create"]}>
                    <CreateAccount />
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

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/login");
            screen.getByText('Your account has been created.');
        });
    });

    test('when form submission goes wrong, users stay on the account creation page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "secondPassword": "Confirm your password",
                "email": "Email Address",
                "identity.createAccount": "From Title",
                "identity.buttonCreateAccount": "Create your account",
                "formSubmissionError": "An error occurred, please try again.",
            }}>
                <MemoryRouter initialEntries={["/account/create"]}>
                    <CreateAccount />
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

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/account/create");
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
                            username: 'username error',
                            email: 'email error',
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
                "username": "Username",
                "password": "Password",
                "secondPassword": "Confirm your password",
                "email": "Email Address",
                "identity.createAccount": "From Title",
                "identity.buttonCreateAccount": "Create your account",
            }}>
                <MemoryRouter initialEntries={["/account/create"]}>
                    <CreateAccount />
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

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/account/create");
            screen.getByText('username error');
            screen.getByText('email error');
            screen.getByText('password error');
            screen.getByText('secondPassword error');
        });
    });
});
