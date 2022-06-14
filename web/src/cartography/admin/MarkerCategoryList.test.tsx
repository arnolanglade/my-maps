import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../application/i18n";
import MarkerCategoryList from "./MarkerCategoryList";
import {HttpMock} from "../../setupTests";
import {createMemoryHistory} from "history";
import {Router} from "react-router-dom";

describe('Marker category list view', () => {
    test('should display a row', async () => {
        HttpMock.onGet('/admin/categories').reply(200, [
            {
                code: 'pub',
                icon: 'bar',
                labelEn: 'label-en',
                labelFr: 'label-fr',
            },
        ]);

        const history = createMemoryHistory();

        render(
            <IntlProvider>
                <Router location={history.location} navigator={history}>
                    <MarkerCategoryList/>
                </Router>
            </IntlProvider>
        );

        await waitFor(() => expect(screen.getByText('pub')).toBeInTheDocument());
        // expect(screen.getByText('bar')).toBeInTheDocument();
        expect(screen.getByText('label-en')).toBeInTheDocument();
        expect(screen.getByText('label-fr')).toBeInTheDocument();
    });

    test('should display several rows', async () => {
        HttpMock.onGet('/admin/categories').reply(200, [
            {
                code: 'pub',
                icon: 'bar',
                labelEn: 'pub-en',
                labelFr: 'pub-fr',
            },
            {
                code: 'restaurant',
                icon: 'restaurant',
                labelEn: 'restaurant-en',
                labelFr: 'restaurant-fr',
            },
        ]);

        const history = createMemoryHistory();

        render(
            <IntlProvider>
                <Router location={history.location} navigator={history}>
                    <MarkerCategoryList/>
                </Router>
            </IntlProvider>
        );

        await waitFor(() => expect(screen.getByText('pub')).toBeInTheDocument());
        expect(screen.getByText('restaurant')).toBeInTheDocument()
    });
});
