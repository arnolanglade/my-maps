import React, {MouseEvent, useEffect, useState} from "react";
import {
    Avatar,
    Button,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemText,
    Popover,
    Typography
} from "@material-ui/core";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import {makeStyles} from "@material-ui/core/styles";
import {ProfileService} from "../../../profile";
import {useIntl} from "react-intl";
import {Link} from "react-router-dom";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import {getMapList, MapList} from "../../map-service";
import AddIcon from "@material-ui/icons/Add";
import ChevronLeftIcon from "@material-ui/icons/ChevronLeft";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    drawer: {
        flexShrink: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
        },
    },
    drawerTitle: {
        padding: theme.spacing(1),
        width: '100%'
    },
    drawerPaper: {
        marginTop: 80,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
        },
    },
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
}));

const MapListDrawer: React.FC<{
    isDrawerOpen: boolean,
    closeDrawer: () => void,
    openCreateMapDialog: () => void
}> = ({isDrawerOpen, closeDrawer, openCreateMapDialog}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [maps, setMaps] = useState<MapList[]>();

    useEffect(() => {
        const getAndSetMapList = async (): Promise<void> => {
            const maps = await getMapList();
            setMaps(maps);
        }

        getAndSetMapList();
    }, []);

    if (!maps) {
        return null;
    }

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    return (
        <Drawer variant="persistent" anchor={'left'}
                open={isDrawerOpen}
                className={classes.drawer}
                classes={{
                    paper: classes.drawerPaper,
                }}
                onClose={onCloseDrawer(false)}>
            <div className={classes.drawerHeader}>
                <Typography variant="h5" className={classes.drawerTitle}>
                    {formatMessage({id: 'cartography.maps.title'})}
                    <IconButton onClick={openCreateMapDialog}>
                        <Avatar>
                            <AddIcon/>
                        </Avatar>
                    </IconButton>
                </Typography>
                <IconButton onClick={closeDrawer}>
                    <ChevronLeftIcon/>
                </IconButton>
            </div>
            <Divider/>

            <List>
                {maps.map((map, index) => (
                    <ListItem button key={map.url}>
                        <ListItemText primary={map.name}/>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

export default MapListDrawer;
