import React, {MouseEvent, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {AppBar, Button, Hidden, IconButton, Popover, Toolbar, Typography} from "@material-ui/core";
import {Menu, ExitToApp, AccountCircle} from "@material-ui/icons";
import SettingsIcon from '@material-ui/icons/Settings';
import Flag from "react-world-flags";

const useStyles = makeStyles((theme) => ({
    menuAction: {
        color: '#FFFFFF',
    },
    menu: {
        flexGrow: 1,
    },
    menuTitle: {
        flexGrow: 1,
        cursor: 'pointer',
    },
    profilePopoverLogoutButton: {
        marginTop: 30,
        textAlign: 'center'
    },
    profilePopoverLanguageButton: {
        marginTop: 20,
        marginLeft: 10,
        marginRight: 10,
        textAlign: 'center'
    },
    profilePopover: {
        padding: theme.spacing(2),
        width: 250,
        textAlign: 'center'
    },
}));

const MapAppBar: React.FC<{
    username?: string,
    email?: string,
    locale: string,
    title?: string,
    onOpenSettings?: () => void,
    onOpenMenu: () => void,
    onLogout: () => void,
    onLanguageSwitch: (language: string) => void,
}> = ({
          username,
          email,
          locale,
          title,
          onOpenSettings,
          onOpenMenu,
          onLogout,
          onLanguageSwitch
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [profilePopoverAnchor, setProfilePopoverAnchor] = useState<HTMLButtonElement>();

    return (
        <>
            <AppBar>
                <Toolbar className={classes.menu}>
                    <>
                        <IconButton
                            data-testid="openMapListDrawer"
                            color="inherit"
                            aria-label="open drawer"
                            onClick={onOpenMenu}
                            edge="start"
                        >
                            <Menu/>
                        </IconButton>
                        <Typography
                            variant="h6"
                            noWrap
                            onClick={onOpenMenu}
                            className={classes.menuTitle}
                        >
                            {title}
                        </Typography>
                    </>
                    {
                        onOpenSettings &&
                        <Hidden xsDown>
                            <IconButton
                                className={classes.menuAction}
                                data-testid="open-settings"
                                onClick={onOpenSettings}
                            >
                                <SettingsIcon fontSize={"large"}/>
                            </IconButton>
                        </Hidden>
                    }
                    <IconButton
                        edge="end"
                        data-testid="open-profile"
                        onClick={(event: MouseEvent<HTMLButtonElement>) => setProfilePopoverAnchor(event.currentTarget)}
                        className={classes.menuAction}
                    >
                        <AccountCircle fontSize={"large"}/>
                    </IconButton>
                </Toolbar>
            </AppBar>

            <Popover
                open={Boolean(profilePopoverAnchor)}
                anchorEl={profilePopoverAnchor}
                onClose={() => setProfilePopoverAnchor(undefined)}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'center',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'center',
                }}
            >
                <div className={classes.profilePopover}>
                    <AccountCircle fontSize={"large"} color={"primary"}/>
                    <Typography variant={"h5"}>{username}</Typography>
                    <Typography variant={"subtitle1"}>{email}</Typography>

                    <Button
                        variant="contained"
                        data-testid={'en' === locale ? 'switch-locale-en-primary' : 'witch-locale-en-default'}
                        color={'en' === locale ? 'primary' : 'default'}
                        className={classes.profilePopoverLanguageButton}
                        onClick={() => onLanguageSwitch('en')}
                    >
                        <Flag code="gb" height="20"/>
                    </Button>

                    <Button
                        variant="contained"
                        data-testid={'fr' === locale ? 'switch-locale-fr-primary' : 'witch-locale-fr-default'}
                        color={'fr' === locale ? 'primary' : 'default'}
                        className={classes.profilePopoverLanguageButton}
                        onClick={() => onLanguageSwitch('fr')}
                    >
                        <Flag code="fr" height="20"/>
                    </Button>

                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth={true}
                        className={classes.profilePopoverLogoutButton}
                        startIcon={<ExitToApp/>}
                        onClick={onLogout}
                    >
                        {formatMessage({id: 'logout'})}
                    </Button>
                </div>
            </Popover>
        </>
    );
};

export default MapAppBar;
