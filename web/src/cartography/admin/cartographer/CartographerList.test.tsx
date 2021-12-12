import React from 'react';
import {render, screen, waitFor} from '@testing-library/react';
import CartographerList from "./CartographerList";
import IntlProvider from "../../../application/i18n";
import {HttpMock} from "../../../setupTests";

describe('Cartographer list view', () => {
    test('should display a data grid of a cartographer', async () => {
        HttpMock.onGet('/admin/cartographers').reply(200, [
            {
                id: 'ada9ff06-f513-4514-bb92-15e1422a72e2',
                username: 'arn0',
                isAdmin: true
            },
            {
                id: '86b25668-35fe-4291-b48d-1692ec5bab30',
                username: 'marie',
                isAdmin: false,
            },
        ]);

        render(
            <IntlProvider>
                <div style={{ height: 400, width: '100%' }}>
                    <CartographerList/>
                </div>
            </IntlProvider>
        );

        await waitFor(() => {
            expect(screen.getByText('arn0')).toBeInTheDocument();
            expect(screen.getByText('marie')).toBeInTheDocument();
        })
    });
});
