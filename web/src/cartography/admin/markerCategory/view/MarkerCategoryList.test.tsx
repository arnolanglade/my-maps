import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../application/i18n";
import MarkerCategoryList from "./MarkerCategoryList";

describe('Marker category list view', () => {
    test('displays a data grid of a marker categories', async () => {
        HttpMock.onGet('/categories').reply(200, [
            {
                code: 'pub',
                icon: 'bar'
            },
            {
                code: 'history',
                icon: 'castle',
            },
        ]);

        render(
            <IntlProvider>
                <MarkerCategoryList/>
            </IntlProvider>
        )

        await waitFor(() => {
            expect(screen.getByText('pub')).toBeInTheDocument();
            expect(screen.getByText('bar')).toBeInTheDocument();

            expect(screen.getByText('history')).toBeInTheDocument();
            expect(screen.getByText('castle')).toBeInTheDocument();
        })
    });

    test('opens and closes the admin menu drawer', async () => {
        HttpMock.onGet('/categories').reply(200, []);

        render(
            <IntlProvider>
                <MarkerCategoryList/>
            </IntlProvider>
        )
        await waitFor(() => {
            fireEvent.click(screen.getByTestId('openDrawer'));
            expect(screen.getByText('Administration')).toBeVisible();

            fireEvent.click(screen.getByTestId('closeDrawer'));
            expect(screen.queryByText('Administration')).not.toBeVisible();
        })
    });
});
