import React from "react";
import {
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Paper,
    styled,
    Typography
} from "@material-ui/core";
import {ChevronLeft} from "@material-ui/icons";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";

const MenuDrawer = styled(Drawer)(({ theme }) => ({
    flexShrink: 0,
    [theme.breakpoints.down('sm')]: {
        width: '100%',
    },
    [theme.breakpoints.up('sm')]: {
        width: 500,
    },
}));

const DrawerTitle = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(1),
    width: '100%',
}));

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));

const DrawerPaper = styled(Paper)(({ theme }) => ({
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

const MenuListItem: React.FC<{
    path: string,
    label: string,
}> = ({
    path,
    label,
}) => {
    const {formatMessage} = useIntl();
    const history = useHistory();

    return (
        <ListItem
            button
            onClick={() => history.push(path)}
        >
            <ListItemText
                primary={formatMessage({id: label})}
            />
        </ListItem>
    );
}
const AdminMenuDrawer: React.FC<{
    isDrawerOpen: boolean,
    onDrawerClose: () => void,
}> = ({
    isDrawerOpen,
    onDrawerClose,
}) => {
    const {formatMessage} = useIntl();

    return (
        <MenuDrawer
            variant="persistent"
            anchor={'left'}
            open={isDrawerOpen}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeader>
                <DrawerTitle>
                    {formatMessage({id: 'administration'})}
                </DrawerTitle>
                <IconButton
                    onClick={onDrawerClose}
                    data-testid='closeDrawer'
                >
                    <ChevronLeft/>
                </IconButton>
            </DrawerHeader>

            <Divider/>

            <List>
                <MenuListItem
                    path='/settings/categories'
                    label='cartography.markerCategoryList'
                />
                <MenuListItem
                    path='/settings/cartographers'
                    label='cartography.cartographerList'
                />
                <MenuListItem
                    path='/maps'
                    label='cartography.mapEdition'
                />
            </List>
        </MenuDrawer>
    );
};

export default AdminMenuDrawer;
