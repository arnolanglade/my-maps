import React, {useContext, ReactNode, useEffect, ReactElement} from "react";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {IntlContext} from '../../application/i18n';
import {logout} from "../../identity";
import {AppBar} from "./index";
import {useHistory} from "react-router-dom";
import {AuthContext} from "../../application/auth";
import {styled} from "@material-ui/core";

export const AppContent = styled("div")(({ theme }) => ({
    width: '100%',
    position: 'absolute',
    [theme.breakpoints.down('sm')]: {
        height: 'calc(100vh - 56px)',
        top: 56,
    },
    [theme.breakpoints.up('sm')]: {
        height: 'calc(100vh - 64px)',
        top: 64,
    },
}));

const PageLayout: React.FC<{
    title?: string|ReactElement,
    children: ReactNode | ReactNode[],
    onOpenMenu: () => void,
}> = ({
    title,
    children,
    onOpenMenu
}) => {
    const {formatMessage} = useIntl();
    const history = useHistory();
    const intlContext = useContext(IntlContext);
    const authContext = useContext(AuthContext);

    useEffect(() => {
        authContext.login();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const logoutCartographer = async () => {
        try {
            await logout();
            authContext.logout();
            history.push(`/login`);
        } catch (e) {
            toast.error(formatMessage({id: 'formSubmissionError'}));
        }
    };

    let openSettings;
    if (authContext?.profile?.isAdmin) {
        openSettings = () => {
            history.push(`/admin/categories`);
        }
    }

    return (
        <>
            <AppBar
                username={authContext?.profile?.username}
                email={authContext?.profile?.email}
                title={title}
                locale={intlContext.locale}
                onOpenMenu={onOpenMenu}
                onLogout={logoutCartographer}
                onOpenSettings={openSettings}
                onLanguageSwitch={(language: string): void => {
                    intlContext.selectLanguage(language)
                }}
            />
            <AppContent>
                {children}
            </AppContent>
        </>
    );
};

export default PageLayout;
