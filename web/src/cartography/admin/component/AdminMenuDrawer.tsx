import React, {ReactElement} from "react";
import {Divider, IconButton, List, ListItem, ListItemIcon, ListItemText, styled, Typography} from "@material-ui/core";
import {ChevronLeft, Map, Person, Room, Settings} from "@material-ui/icons";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import {DrawerPaper, MenuDrawer} from "../../common";


const DrawerTitle = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(1),
    width: '100%',
    display: 'flex',
    alignItems: 'center',
}));

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));

const MenuListItem: React.FC<{
    path: string,
    label: string,
    icon: ReactElement,
}> = ({
    path,
    label,
    icon,
}) => {
    const {formatMessage} = useIntl();
    const history = useHistory();

    return (
        <ListItem
            button
            onClick={() => history.push(path)}
        >
            <ListItemIcon>
                {icon}
            </ListItemIcon>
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
            open={isDrawerOpen}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeader>
                <Settings />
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
                    path='/admin/categories'
                    label='cartography.markerCategoryList'
                    icon={<Room />}
                />
                <MenuListItem
                    path='/admin/cartographers'
                    label='cartography.cartographerList'
                    icon={<Person />}
                />
                <MenuListItem
                    path='/maps'
                    label='cartography.mapEdition'
                    icon={<Map />}
                />
            </List>
        </MenuDrawer>
    );
};

export default AdminMenuDrawer;
