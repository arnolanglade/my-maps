import React, {MouseEvent} from "react";
import {AppBar, IconButton, Toolbar, Typography} from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import {makeStyles} from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    profileButton: {
        color: '#FFFFFF'
    },
    menu: {
        flexGrow: 1,
        padding: theme.spacing(1)
    },
    menuTitle: {
        flexGrow: 1,
    },
}));

const MapAppBar: React.FC<{
    title?: string,
    openDrawer: () => void,
    openProfile: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({title, openDrawer, openProfile}) => {
    const classes = useStyles();

    return (
        <AppBar>
            <Toolbar className={classes.menu}>
                <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    onClick={openDrawer}
                    edge="start"
                >
                    <MenuIcon/>
                </IconButton>
                <Typography variant="h6" noWrap className={classes.menuTitle}>
                    {title}
                </Typography>
                <IconButton onClick={openProfile}>
                    <AccountCircleIcon fontSize={"large"} className={classes.profileButton}/>
                </IconButton>
            </Toolbar>
        </AppBar>
    );
};

export default MapAppBar;
