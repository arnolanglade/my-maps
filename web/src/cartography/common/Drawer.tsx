import React from "react"
import {Paper, styled, SwipeableDrawer} from "@material-ui/core";

export const desktopDrawerWidth = 500;
export const MenuDrawer = styled(
    (props) => <SwipeableDrawer variant="persistent" onClose={() => {}} onOpen={() => {}} anchor={'left'} {...props} />
)(({theme}) => ({
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
    },
}));

export const DrawerPaper = styled(Paper)(({theme}) => ({
    position: 'absolute',
    zIndex: 1300,
    bottom: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        height: 'calc(100vh - 56px)',
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
        height: 'calc(100vh - 64px)',
    },
}));

export const DrawerHeaderWithTitle = styled("div")(() => ({
    display: 'flex',
    justifyContent: 'flex-end',
}));
