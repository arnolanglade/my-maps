import React, {MouseEvent} from "react";
import {AppBar, IconButton, Toolbar, Typography} from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import SettingsIcon from '@material-ui/icons/Settings';
import {makeStyles} from "@material-ui/core/styles";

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
}));

const MapAppBar: React.FC<{
    title?: string,
    isOpenSettingsActionDisplayed?: boolean,
    onOpenMenuClick: () => void,
    onOpenProfileClick: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({
          title,
          isOpenSettingsActionDisplayed = false,
          onOpenMenuClick,
          onOpenProfileClick
      }) => {
    const classes = useStyles();

    return (
        <AppBar>
            <Toolbar className={classes.menu}>
                <>
                    <IconButton
                        data-testid="openMapListDrawer"
                        color="inherit"
                        aria-label="open drawer"
                        onClick={onOpenMenuClick}
                        edge="start"
                    >
                        <MenuIcon/>
                    </IconButton>
                    <Typography
                        variant="h6"
                        noWrap
                        onClick={onOpenMenuClick}
                        className={classes.menuTitle}
                    >
                        {title}
                    </Typography>
                </>
                {
                    isOpenSettingsActionDisplayed &&
                    <IconButton
                        className={classes.menuAction}
                        data-testid="open-settings-action"
                    >
                        <SettingsIcon fontSize={"large"}/>
                    </IconButton>
                }
                <IconButton
                    edge="end"
                    data-testid="openProfilePopover"
                    onClick={onOpenProfileClick}
                    className={classes.menuAction}
                >
                    <AccountCircleIcon fontSize={"large"}/>
                </IconButton>
            </Toolbar>
        </AppBar>
    );
};

export default MapAppBar;
