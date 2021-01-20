import React, {useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {useHistory} from "react-router-dom";
import {getMapList, Map} from "../../map-service";
import {
    Divider,
    Drawer,
    IconButton as Icon,
    List,
    ListItem,
    ListItemSecondaryAction,
    ListItemText,
    Typography
} from "@material-ui/core";
import {Add, ChevronLeft, Edit} from "@material-ui/icons";
import IconButton from "../../../component/IconButton";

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
        position: 'absolute',
        zIndex: 1300,
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
            height: 'calc(100vh - 56px)',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
            height: 'calc(100vh - 64px)',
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
    refreshMapList: boolean,
    selectMap: () => void,
    openCreateMapDialog: () => void,
    openRenameMapDialog: (map: Map) => void,
    closeDrawer: () => void,
}> = ({isDrawerOpen, refreshMapList, selectMap, openCreateMapDialog, openRenameMapDialog, closeDrawer}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [maps, setMaps] = useState<Map[]>();
    const history = useHistory();

    useEffect(() => {
        const getAndSetMapList = async (): Promise<void> => {
            const maps = await getMapList();
            setMaps(maps);
        }

        getAndSetMapList();
    }, [isDrawerOpen, refreshMapList]);

    const onCloseDrawer = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }
    };

    return (
        <Drawer
            variant="persistent" anchor={'left'}
            open={isDrawerOpen}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
            onClose={onCloseDrawer(false)}
        >
            <div className={classes.drawerHeader}>
                <Typography variant="h5" className={classes.drawerTitle}>
                    {formatMessage({id: 'cartography.maps.title'})}
                    <IconButton
                        title="cartography.createMap"
                        placement="right"
                        onClick={openCreateMapDialog}
                    >
                        <Add/>
                    </IconButton>
                </Typography>
                <Icon onClick={closeDrawer}>
                    <ChevronLeft/>
                </Icon>
            </div>

            <Divider/>

            <List>
                {maps?.map((map, index) => (
                    <ListItem
                        button
                        key={map.mapId}
                        onClick={() => {
                            selectMap()
                            closeDrawer();
                            history.push(`/maps/${map.mapId}`);
                        }}
                    >
                        <ListItemText
                            primary={map.name}
                            key={map.mapId}
                        />
                        <ListItemSecondaryAction onClick={() => openRenameMapDialog(map)}>
                            <IconButton
                                title="cartography.renameMap"
                                placement="left"
                            >
                                <Edit/>
                            </IconButton>
                        </ListItemSecondaryAction>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    );
};

export default MapListDrawer;
