import React from "react";
import {
    errorNotification,
    notification,
    NotificationBar,
    NotificationType,
    successNotification,
    useNotification
} from "./notifications";
import {renderHook, act} from "@testing-library/react-hooks";
import {render, screen, waitFor} from "@testing-library/react";
import {IntlProvider} from "react-intl";

describe('Notifications', () => {
    describe('useNotification', () => {
        test('should render a success notification',  () => {
            const { result } = renderHook(
                () => useNotification()
            );

            act(() => {
                result.current.sendSuccessNotification('message.key')
            })

            expect(result.current.notification).toEqual(successNotification('message.key'))
        });

        test('should render a error notification',  () => {
            const { result } = renderHook(
                () => useNotification()
            );

            act(() => {
                result.current.sendErrorNotification('message.key')
            })

            expect(result.current.notification).toEqual(errorNotification('message.key'))
        });
    });

    describe('NotificationBar component', () => {
        test.each([
            ["success"],
            ["error"]
        ])('should display a/an %s notification',  (type: NotificationType) => {
            render(
                <IntlProvider locale="en" messages={{'message.key': 'my message'}}>
                    <NotificationBar notification={notification('message.key', type)} />
                </IntlProvider>
            );

            expect(screen.getByText('my message')).toBeInTheDocument();
            expect(screen.getByTestId(`notification.${type}`)).toBeInTheDocument();
        });

        test('should hide the notification bar when there is no notification',  () => {
            render(<NotificationBar />);

            expect(screen.queryByTestId('notification-bar')).not.toBeInTheDocument();
        });

        test('should hide the notification after 4s',  async () => {
            render(
                <IntlProvider locale="en" messages={{'message.key': 'my message'}}>
                    <NotificationBar notification={successNotification('message.key')} autoHideDuration={500} />
                </IntlProvider>
            );

            await waitFor(() => expect(screen.queryByTestId('notification-bar')).not.toBeInTheDocument());
        });
    });
});