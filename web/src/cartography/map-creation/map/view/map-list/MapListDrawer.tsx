import React, {ReactElement, useContext, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import {getMapList} from "../../use-cases/map";
import {
    AppBar,
    Button,
    Chip,
    IconButton as Icon,
    List,
    ListItem,
    ListItemText,
    styled,
    Tab,
    Tabs,
    Typography,
} from "@material-ui/core";
import {ChevronLeft, Face} from "@material-ui/icons";
import {Map} from "../../domain/map";
import {Alert, AlertTitle, TabContext, TabPanel} from "@material-ui/lab";
import {Cartographer} from "../../../cartographer/domain";
import {AuthContext} from "../../../../../application/auth";
import {DrawerPaper, MenuDrawer, DrawerHeaderWithTitle} from "../../../../common";

export const MapTabPanel = styled(TabPanel)(({theme}) => ({
    padding: theme.spacing(0),
}));

export const NoMapMessage = styled(Alert)(({theme}) => ({
    margin: theme.spacing(2)
}));

export const CartographersChip = styled(Chip)(({theme}) => ({
    marginRight: theme.spacing(0.5)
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
    if (0 === maps?.length || undefined === maps) {
        return emptyMapListMessage;
    }

    return (
        <List>
            {maps?.map((map: Map) => (
                <ListItem
                    button
                    key={map.mapId()}
                    onClick={() => onMapItemClick(map)}
                >
                    <ListItemText
                        primary={<Typography color={"textPrimary"}>{map.name()}</Typography>}
                        disableTypography={true}
                        secondary={
                            <>
                                <Typography variant={"body2"} color={"textSecondary"}>{map.description()}</Typography>
                                {
                                    extractCartographerFromMap(map).map(
                                        (cartographer: Cartographer): ReactElement => <CartographersChip label={cartographer.username}
                                                                                                         icon={<Face />}
                                                                                                         variant="outlined" />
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
        <MenuDrawer
            variant="persistent" anchor={'left'}
            open={isDrawerOpened}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <Icon onClick={onDrawerClose}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>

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
                <MapTabPanel value="yourMapsTab">
                    <MapList
                        maps={maps?.filter((map: Map): boolean => map.isOwnedBy(authContext?.profile?.username))}
                        onMapItemClick={(map: Map) => {
                            onMapSelect && onMapSelect();
                            onDrawerClose();
                            history.push(`/maps/${map.mapId()}`);
                        }}
                        extractCartographerFromMap={(map) => map.cartographersAllowedToEditMap()}
                        emptyMapListMessage={
                            <NoMapMessage severity="info">
                                <AlertTitle>{formatMessage({id: 'cartography.mapListEmpty'})}</AlertTitle>
                                <Button onClick={onCreateMapButtonClick} color="primary" variant="outlined">
                                    {formatMessage({id: 'cartography.createFirstMap'})}
                                </Button>
                            </NoMapMessage>
                        }
                     />
                </MapTabPanel>
                <MapTabPanel value="mapsSharedWithYouTab">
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
                            <NoMapMessage severity="info">
                                <AlertTitle>{formatMessage({id: 'cartography.sharedMapListEmpty'})}</AlertTitle>
                            </NoMapMessage>
                        }
                    />
                </MapTabPanel>
            </TabContext>
        </MenuDrawer>
    );
};

export default MapListDrawer;
