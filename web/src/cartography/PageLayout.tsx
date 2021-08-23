import React, {useContext, ReactNode, useEffect} from "react";
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {IntlContext} from '../application/internationalization';
import {logout} from "../identity/account/account-service";
import {AppBar} from "./component";
import {useHistory} from "react-router-dom";
import {AuthContext} from "../application/auth";

const useStyles = makeStyles((theme) => ({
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
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    };

    let openSettings;
    if (authContext?.profile?.isAdmin) {
        openSettings = () => {
            history.push(`/categories`);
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
