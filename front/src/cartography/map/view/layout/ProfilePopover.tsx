import React, {MouseEvent} from "react";
import { Button, Popover, Typography} from "@material-ui/core";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import {makeStyles} from "@material-ui/core/styles";
import {ProfileService} from "../../../profile";
import {useIntl} from "react-intl";
import {Link} from "react-router-dom";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";

const useStyles = makeStyles((theme) => ({
    profilePopoverLogoutButton: {
        top: 30,
        width: 250,
        textAlign: 'center'
    },
    profilePopover: {
        padding: theme.spacing(2),
        width: 250,
        height: 156,
        textAlign: 'center'
    },
}));

const ProfilePopover: React.FC<{
    profile?: ProfileService
    isProfilePopoverOpen: boolean,
    profilePopoverAnchor: HTMLButtonElement | null,
    closeProfilePopover: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({profile, isProfilePopoverOpen, profilePopoverAnchor, closeProfilePopover}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();

    if (!profile) {
        return null;
    }

    return (
        <Popover
            open={isProfilePopoverOpen}
            anchorEl={profilePopoverAnchor}
            onClose={closeProfilePopover}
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
                <AccountCircleIcon fontSize={"large"} color={"primary"}/>
                <Typography variant={"h5"}>{profile.username}</Typography>
                {profile.email}
                <Link to={'/login'}>
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth={true}
                        className={classes.profilePopoverLogoutButton}
                        startIcon={<ExitToAppIcon/>}
                    >
                        {formatMessage({id: 'logout'})}
                    </Button>
                </Link>
            </div>
        </Popover>
    );
};


export default ProfilePopover;
