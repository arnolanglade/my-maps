import React, {useState} from 'react';
import { useIntl } from 'react-intl';
import AccountCircleIcon from '@material-ui/icons/AccountCircle';
import ChevronLeftIcon from '@material-ui/icons/ChevronLeft';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import MapIcon from '@material-ui/icons/Map';
import {
    Button,
    IconButton,
    Popover,
    Typography,
    Divider,
    Drawer,
    List,
    ListItem,
    ListItemText
} from '@material-ui/core';
import {makeStyles} from '@material-ui/core/styles';
import {Link} from "react-router-dom";

const sidebarWidth = 500;

const useStyles = makeStyles((theme) => ({
    profilePopover: {
        padding: theme.spacing(2),
        width: 250,
        height: 156,
        textAlign: 'center'
    },
    profilePopoverLogoutButton: {
        top: 30,
        width: 250,
        textAlign: 'center'
    },
    openProfileButton: {
        position: 'absolute',
        top: 10,
        right: 10
    },
    sidebar: {
        width: sidebarWidth,
        flexShrink: 0,
    },
    sidebarTitle: {
        padding: theme.spacing(2),
        margin: 0
    },
    sidebarPaper: {
        width: sidebarWidth,
    },
    sidebarHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
}));

const MapEdition: React.FC = () => {
    const classes = useStyles();
    const { formatMessage } = useIntl();

    const [isSidebarOpen, toggleSidebarState] = useState<boolean>(false);

    const [profilePopoverAnchor, setProfilePopoverAnchor] = React.useState<HTMLButtonElement|null>(null);
    const isProfilePopoverOpen = Boolean(profilePopoverAnchor);
    const profilePopoverId = isProfilePopoverOpen ? 'simple-popover' : undefined;

    const onCloseSidebar = (open: boolean) => (event: { key: string, type: string }) => {
        if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
            return;
        }

        toggleSidebarState(open);
    };

    return (
        <div className="App">
            <Drawer variant="persistent" anchor={'left'}
                    open={isSidebarOpen}
                    className={classes.sidebar}
                    classes={{
                        paper: classes.sidebarPaper,
                    }}
                    onClose={onCloseSidebar(false)}>
                <div className={classes.sidebarHeader}>
                    <IconButton onClick={() => toggleSidebarState(false)}>
                        <ChevronLeftIcon/>
                    </IconButton>
                </div>
                <Divider/>
                <h2 className={classes.sidebarTitle}>
                    <MapIcon/> {formatMessage({ id: 'cartography.maps.title' })}
                </h2>
                <List>
                    {['Voyage au Portugal', 'Bons plans sur Nantes', 'Spots Skate Bordeaux', 'Spot Landes'].map((text, index) => (
                        <ListItem button key={text}>
                            <ListItemText primary={text}/>
                        </ListItem>
                    ))}
                </List>
            </Drawer>

            <div>
                <IconButton className={classes.openProfileButton} onClick={(event) => setProfilePopoverAnchor(event.currentTarget)}>
                    <AccountCircleIcon fontSize={"large"} color={"primary"} />
                </IconButton>

                <Popover
                    id={profilePopoverId}
                    open={isProfilePopoverOpen}
                    anchorEl={profilePopoverAnchor}
                    onClose={() => setProfilePopoverAnchor(null)}
                    anchorOrigin={{
                        vertical: 'bottom',
                        horizontal: 'center',
                    }}
                    transformOrigin={{
                        vertical: 'top',
                        horizontal: 'center',
                    }}
                >
                    <div className={classes.profilePopover}>
                        <AccountCircleIcon fontSize={"large"} color={"primary"} />
                        <Typography variant={"h5"}>arn0</Typography>
                        arnaud.langlade@gmail.com
                        <Link to={'/login'}>
                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth={true}
                                className={classes.profilePopoverLogoutButton}
                                startIcon={<ExitToAppIcon />}
                            >
                                {formatMessage({ id: 'logout' })}
                            </Button>
                        </Link>
                    </div>
                </Popover>

                <Button onClick={() => toggleSidebarState(true)}>
                    Open side bar
                </Button>
            </div>
        </div>
    );
}

export default MapEdition;

