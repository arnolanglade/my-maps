import React, {MouseEvent} from "react";
import {AppBar, IconButton, Toolbar, Typography} from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import SettingsIcon from '@material-ui/icons/Settings';
import {makeStyles} from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    profileButton: {
        color: '#FFFFFF',
        padding: 0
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
    openMapListDrawer: () => void,
    openProfilePopover: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({title, openMapListDrawer, openProfilePopover}) => {
    const classes = useStyles();

    return (
        <AppBar>
            <Toolbar className={classes.menu}>
                <>
                    <IconButton
                        data-testid="openMapListDrawer"
                        color="inherit"
                        aria-label="open drawer"
                        onClick={openMapListDrawer}
                        edge="start"
                    >
                        <MenuIcon/>
                    </IconButton>
                    <Typography
                        variant="h6"
                        noWrap
                        onClick={openMapListDrawer}
                        className={classes.menuTitle}
                    >
                        {title}
                    </Typography>
                </>
                <IconButton
                    className={classes.profileButton}
                >
                    <SettingsIcon fontSize={"large"} />
                </IconButton>
                <IconButton
                    data-testid="openProfilePopover"
                    onClick={openProfilePopover}
                    className={classes.profileButton}
                >
                    <AccountCircleIcon fontSize={"large"} />
                </IconButton>
            </Toolbar>
        </AppBar>
    );
};

export default MapAppBar;
