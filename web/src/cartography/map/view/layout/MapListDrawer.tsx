import React, {useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {useHistory} from "react-router-dom";
import {getMapList} from "../../use-case";
import {
    AppBar,
    Drawer,
    IconButton as Icon,
    List,
    ListItem,
    ListItemText,
    Tab,
    Tabs,
} from "@material-ui/core";
import {ChevronLeft} from "@material-ui/icons";
import {Map} from "../../domain";
import {TabContext, TabPanel} from "@material-ui/lab";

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
        justifyContent: 'flex-end',
    },
    tabPanel: {
        padding: 0,
    },
}));

const MapList: React.FC<{
    maps: Map[]|undefined,
    selectMap: () => void,
    closeDrawer: () => void,
}> = ({maps, selectMap, closeDrawer}) => {
    const history = useHistory();

    return (
        <List>
            {maps?.map((map: Map) => (
                <ListItem
                    button
                    key={map.mapId()}
                    onClick={() => {
                        selectMap()
                        closeDrawer();
                        history.push(`/maps/${map.mapId()}`);
                    }}
                >
                    <ListItemText
                        primary={map.name()}
                        secondary={map.description()}
                    />
                </ListItem>
            ))}
        </List>
    );
};

const MapListDrawer: React.FC<{
    isDrawerOpen: boolean,
    refreshMapList: boolean,
    selectMap: () => void,
    closeDrawer: () => void,
}> = ({isDrawerOpen, refreshMapList, selectMap, closeDrawer}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [maps, setMaps] = useState<Map[]>();
    const [openedTabIndex, setOpenedTabIndex] = useState<string>('yourMapsTab');

    useEffect(() => {
        const getAndSetMapList = async (): Promise<void> => {
            const maps = await getMapList();
            setMaps(maps);
        }

        getAndSetMapList();
    }, [isDrawerOpen, refreshMapList]);

    return (
        <Drawer
            variant="persistent" anchor={'left'}
            open={isDrawerOpen}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
        >
            <div className={classes.drawerHeader}>
                <Icon onClick={closeDrawer}>
                    <ChevronLeft/>
                </Icon>
            </div>

            <TabContext value={openedTabIndex}>
                <AppBar position="static" color="transparent">
                    <Tabs value={openedTabIndex}
                          centered={true}
                          onChange={(event: React.ChangeEvent<{}>, tabIndex: string) => setOpenedTabIndex(tabIndex)}
                          indicatorColor="primary"
                          textColor="primary"
                    >
                        <Tab label={formatMessage({id: 'cartography.yourMaps'})} value="yourMapsTab" />
                        <Tab label={formatMessage({id: 'cartography.mapsSharedWithYou'})} value="mapsSharedWithYouTab" />
                    </Tabs>
                </AppBar>
                <TabPanel value="yourMapsTab" className={classes.tabPanel}>
                    <MapList maps={maps?.filter((map: Map): boolean => !map.isSharedWithYou())}
                             closeDrawer={closeDrawer}
                             selectMap={selectMap}
                     />
                </TabPanel>
                <TabPanel value="mapsSharedWithYouTab" className={classes.tabPanel}>
                    <MapList maps={maps?.filter((map: Map): boolean => map.isSharedWithYou())}
                             closeDrawer={closeDrawer}
                             selectMap={selectMap}
                    />
                </TabPanel>
            </TabContext>
        </Drawer>
    );
};

export default MapListDrawer;
