import React, {useContext, ReactNode, useEffect} from "react";
import { makeStyles } from '@mui/styles';
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {IntlContext} from '../../application/i18n';
import {logout} from "../../identity/account";
import {AppBar} from "./index";
import {useHistory} from "react-router-dom";
import {AuthContext} from "../../application/auth";
import {Theme} from "@mui/material/styles";

const useStyles = makeStyles((theme: Theme) => ({
    appContent: {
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
    },
}));

const PageLayout: React.FC<{
    title?: string,
    children: ReactNode | ReactNode[],
    onOpenMenu: () => void,
}> = ({
          title,
          children,
          onOpenMenu
      }) => {
    const classes = useStyles();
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
        <div>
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
            <div className={classes.appContent}>
                {children}
            </div>
        </div>
    );
};

export default PageLayout;
