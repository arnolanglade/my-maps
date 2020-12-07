import React from 'react';
import {fireEvent, render, waitFor, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MemoryRouter, Route} from "react-router-dom";
import {ToastContainer} from "react-toastify";
import ProfilePopover from "./ProfilePopover";

describe('Profile Popover', () => {
    test('when a user logs out he is redirected to the login page', async () => {
        HttpMock.onGet('/cartographers').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com'
        });

        HttpMock.onPost().reply(200);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <ProfilePopover
                        isProfilePopoverOpen={true}
                        profilePopoverAnchor={ <button /> }
                        closeProfilePopover={jest.fn()}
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

        fireEvent.click(screen.getByText('Logout'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/login");
        });
    });

    test('if logout fails a message is displayed to the user and the user stays on the same page', async () => {
        HttpMock.onGet('/cartographers').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com'
        });

        HttpMock.onPost().reply(500);

        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
                "identity.formSubmissionError": "An error occurred, please try again.",
            }}>
                <MemoryRouter initialEntries={["/maps"]}>
                    <ProfilePopover
                        isProfilePopoverOpen={true}
                        profilePopoverAnchor={ <button /> }
                        closeProfilePopover={jest.fn()}
                    />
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

        fireEvent.click(screen.getByText('Logout'));

        await waitFor(() => {
            expect(testLocation.pathname).toBe("/maps");
            screen.getByText('An error occurred, please try again.');
        });
    });

    test('it displays the profile information', async () => {
        HttpMock.onGet('/cartographers').reply(200, {
            username: 'Pepito',
            email: 'pepito@gmail.com'
        });


        let testLocation;
        render(
            <IntlProvider locale='en' messages={{
                "logout": "Logout",
            }}>
                    <ProfilePopover
                        isProfilePopoverOpen={true}
                        profilePopoverAnchor={ <button /> }
                        closeProfilePopover={jest.fn()}
                    />
            </IntlProvider>
        );

        await waitFor(() => {
            screen.getByText('Pepito');
            screen.getByText('pepito@gmail.com');
        });
    });
});
