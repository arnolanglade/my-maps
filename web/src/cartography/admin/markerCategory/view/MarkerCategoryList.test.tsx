import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../application/i18n";
import MarkerCategoryList from "./MarkerCategoryList";

describe('Marker category list view', () => {
    test('displays a data grid of a marker categories', async () => {
        HttpMock.onGet('/admin/categories').reply(200, [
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
        );

        await waitFor(() => {
            expect(screen.getByText('pub')).toBeInTheDocument();
            expect(screen.getByText('bar')).toBeInTheDocument();

            expect(screen.getByText('history')).toBeInTheDocument();
            expect(screen.getByText('castle')).toBeInTheDocument();
        })
    });
});
