import React from "react"
import {Drawer, Paper, styled} from "@material-ui/core";

export const MenuDrawer = styled((props) => <Drawer {...props} variant="persistent" anchor={'left'} />)(({theme}) => ({
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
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

export const DrawerHeaderWithTitle = styled("div")(({theme}) => ({
    display: 'flex',
    justifyContent: 'flex-end',
}));
