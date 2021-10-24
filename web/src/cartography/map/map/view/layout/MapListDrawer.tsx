import React, {ReactElement, useContext, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {makeStyles, Theme} from "@material-ui/core/styles";
import {useHistory} from "react-router-dom";
import {getMapList} from "../../use-cases/map";
import {
    AppBar,
    Button,
    Chip,
    Drawer,
    IconButton as Icon,
    List,
    ListItem,
    ListItemText,
    Tab,
    Tabs,
    Typography,
} from "@material-ui/core";
import {ChevronLeft, Face} from "@material-ui/icons";
import {Map} from "../../domain/map";
import {Alert, AlertTitle, TabContext, TabPanel} from "@material-ui/lab";
import {Cartographer} from "../../../cartographer/domain";
import {AuthContext} from "../../../../../application/auth";

const drawerWidth = 500;

const useStyles = makeStyles((theme: Theme) => ({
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
    emptyMapListAlert: {
        margin: theme.spacing(2)
    },
    cartographersChip: {
        marginRight: theme.spacing(0.5)
    },
}));

const MapList: React.FC<{
    maps: Map[]|undefined,
    emptyMapListMessage: ReactElement,
    extractCartographerFromMap: (map: Map) => Cartographer[]
    onMapItemClick: (map: Map) => void,
}> = ({
     maps,
     onMapItemClick,
     emptyMapListMessage,
     extractCartographerFromMap
}) => {
    const classes = useStyles();

    if (0 === maps?.length || undefined === maps) {
        return emptyMapListMessage;
    }

    return (
        <List>
            {maps?.map((map: Map) => (
                <ListItem
                    button
                    key={map.mapId()}
                    onClick={() => {
                        onMapItemClick(map);
                    }}
                >
                    <ListItemText
                        primary={<Typography color={"textPrimary"}>{map.name()}</Typography>}
                        disableTypography={true}
                        secondary={
                            <>
                                <Typography variant={"body2"} color={"textSecondary"}>{map.description()}</Typography>
                                {
                                    extractCartographerFromMap(map).map(
                                        (cartographer: Cartographer): ReactElement => <Chip label={cartographer.username}
                                                                                            icon={<Face />}
                                                                                            variant="outlined"
                                                                                            className={classes.cartographersChip}/>
                                    )
                                }
                            </>
                        }
                    />
                </ListItem>
            ))}
        </List>
    );
};

const MapListDrawer: React.FC<{
    isDrawerOpened: boolean,
    onDrawerClose: () => void,
    refreshMapList?: boolean,
    onCreateMapButtonClick?: () => void,
    onMapSelect?: () => void,
}> = ({
    isDrawerOpened,
    refreshMapList,
    onMapSelect,
    onDrawerClose,
    onCreateMapButtonClick
}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();
    const authContext = useContext(AuthContext);
    const [maps, setMaps] = useState<Map[]>();
    const [openedTabIndex, setOpenedTabIndex] = useState<string>('yourMapsTab');

    useEffect(() => {
        const getAndSetMapList = async (): Promise<void> => {
            const maps = await getMapList();
            setMaps(maps);
        }

        getAndSetMapList();
    }, [isDrawerOpened, refreshMapList]);

    return (
        <Drawer
            variant="persistent" anchor={'left'}
            open={isDrawerOpened}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
        >
            <div className={classes.drawerHeader}>
                <Icon onClick={onDrawerClose}>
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
                    <MapList
                        maps={maps?.filter((map: Map): boolean => map.isOwnedBy(authContext?.profile?.username))}
                        onMapItemClick={(map: Map) => {
                            onMapSelect && onMapSelect();
                            onDrawerClose();
                            history.push(`/maps/${map.mapId()}`);
                        }}
                        extractCartographerFromMap={(map) => map.cartographersAllowedToEditMap()}
                        emptyMapListMessage={
                            <Alert severity="info" className={classes.emptyMapListAlert}>
                                <AlertTitle>{formatMessage({id: 'cartography.mapListEmpty'})}</AlertTitle>
                                <Button onClick={onCreateMapButtonClick} color="primary" variant="outlined">
                                    {formatMessage({id: 'cartography.createFirstMap'})}
                                </Button>
                            </Alert>
                        }
                     />
                </TabPanel>
                <TabPanel value="mapsSharedWithYouTab" className={classes.tabPanel}>
                    <MapList
                        maps={maps?.filter((map: Map): boolean => !map.isOwnedBy(authContext?.profile?.username))}
                        onMapItemClick={(map: Map) => {
                            onMapSelect && onMapSelect();
                            onDrawerClose();
                            history.push(`/maps/${map.mapId()}`);
                        }}
                        extractCartographerFromMap={
                            (map) => map.extractCartographersWithout(authContext?.profile?.username)
                        }
                        emptyMapListMessage={
                            <Alert severity="info" className={classes.emptyMapListAlert}>
                                <AlertTitle>{formatMessage({id: 'cartography.sharedMapListEmpty'})}</AlertTitle>
                            </Alert>
                        }
                    />
                </TabPanel>
            </TabContext>
        </Drawer>
    );
};

export default MapListDrawer;
