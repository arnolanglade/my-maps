import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route, Router} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import CreateAccount from "./CreateAccount";
import {HttpMock} from "../setupTests";
import {createMemoryHistory} from "history";

describe('Create an account', () => {
    test('when users create an account with valid data, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(201);
        const history = createMemoryHistory();
        history.push('/account/create');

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
                <Router location={history.location} navigator={history}>
                    <CreateAccount />
                    <ToastContainer
                        position="bottom-right"
                        pauseOnFocusLoss
                    />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => expect(history.location.pathname).toBe("/login"));
        expect(screen.getByText('Your account has been created.')).toBeInTheDocument();
    });

    test('when form submission goes wrong, users stay on the account creation page and an error message is displayed', async () => {
        HttpMock.onPost().reply(500);
        const history = createMemoryHistory();
        history.push('/account/create');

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
                <Router location={history.location} navigator={history}>
                    <CreateAccount />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => expect(screen.getByText('An error occurred, please try again.')).toBeInTheDocument());
        expect(history.location.pathname).toBe("/account/create");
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
        const history = createMemoryHistory();
        history.push('/account/create');

        render(
            <IntlProvider locale='en' messages={{
                "username": "Username",
                "password": "Password",
                "secondPassword": "Confirm your password",
                "email": "Email Address",
                "identity.createAccount": "From Title",
                "identity.buttonCreateAccount": "Create your account",
            }}>
                <Router location={history.location} navigator={history}>
                    <CreateAccount />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Create your account'));

        await waitFor(() => expect(screen.getByText('username error')).toBeInTheDocument());
        expect(screen.getByText('email error')).toBeInTheDocument();
        expect(screen.getByText('password error')).toBeInTheDocument();
        expect(screen.getByText('secondPassword error')).toBeInTheDocument();
        expect(history.location.pathname).toBe("/account/create");
    });
});
