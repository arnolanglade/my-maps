import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {Router} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import AskForResetPassword from "./AskForResetPassword";
import {HttpMock} from "../setupTests";
import {createMemoryHistory} from "history";

describe('Ask for a new password', () => {
    test('when users ask for a new password, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(204);
        const history = createMemoryHistory();
        history.push('/accounts/ask-for-reset-password');

        render(
            <IntlProvider locale='en' messages={{
                "email": "Email Address",
                "identity.passwordRenewalRequestHasBeenSent": "The renewal password request has been sent.",
                "identity.askForResetPassword": "Ask for a new password",
                "identity.buttonAskForNewPassword": "Reset password",
            }}>
                <Router location={history.location} navigator={history}>
                    <AskForResetPassword />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => expect(history.location.pathname).toBe("/login"));
        expect(screen.getByText('The renewal password request has been sent.')).toBeInTheDocument();
    });

    test('if something goes wrong, users stay on the page and an error message is displayed to the user', async () => {
        HttpMock.onPost().reply(500);
        const history = createMemoryHistory();
        history.push('/accounts/ask-for-reset-password');

        render(
            <IntlProvider locale='en' messages={{
                "email": "Email Address",
                "formSubmissionError": "An error occurred, please try again.",
                "identity.askForResetPassword": "Ask for a new password",
                "identity.buttonAskForNewPassword": "Reset password",
            }}>
                <Router location={history.location} navigator={history}>
                    <AskForResetPassword />
                    <ToastContainer />
                </Router>
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Reset password'));

        await waitFor(() => expect(screen.getByText('An error occurred, please try again.')).toBeInTheDocument());
        expect(history.location.pathname).toBe("/accounts/ask-for-reset-password");
    });
});
