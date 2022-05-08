import React from "react";
import {toast, ToastContainer} from "react-toastify";
import {useIntl} from "react-intl";

export const useNotification = () => {
    const {formatMessage} = useIntl();

    const success = (message: string) => {
        toast.success(formatMessage({id: message}));
    }

    const error = (message: string) => {
        toast.error(formatMessage({id: message}));
    }

    return {
        success,
        error,
    }
}

export const Notifications: React.FC = () => {
    return (
        <ToastContainer
            position="bottom-right"
            pauseOnFocusLoss
        />
    );
};
