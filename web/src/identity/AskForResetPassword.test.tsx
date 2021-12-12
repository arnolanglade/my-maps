import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import AskForResetPassword from "./AskForResetPassword";
import {HttpMock} from "../setupTests";

describe('Ask for a new password', () => {
    test('when users ask for a new password, they are redirected to the login page and a success message is displayed', async () => {
        HttpMock.onPost().reply(204);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "email": "Email Address",
                "identity.passwordRenewalRequestHasBeenSent": "The renewal password request has been sent.",
                "identity.askForResetPassword": "Ask for a new password",
                "identity.buttonAskForNewPassword": "Reset password",
            }}>
                <MemoryRouter initialEntries={["/account/create"]}>
                    <AskForResetPassword />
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
            screen.getByText('The renewal password request has been sent.');
        });
    });

    test('if something goes wrong, users stay on the page and an error message is displayed to the user', async () => {
        HttpMock.onPost().reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "email": "Email Address",
                "formSubmissionError": "An error occurred, please try again.",
                "identity.askForResetPassword": "Ask for a new password",
                "identity.buttonAskForNewPassword": "Reset password",
            }}>
                <MemoryRouter initialEntries={["/accounts/ask-for-reset-password"]}>
                    <AskForResetPassword />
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
            expect(testLocation.pathname).toBe("/accounts/ask-for-reset-password");
            screen.getByText('An error occurred, please try again.');
        });
    });
});
