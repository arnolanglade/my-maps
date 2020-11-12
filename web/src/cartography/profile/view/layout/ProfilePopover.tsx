import React, {MouseEvent} from "react";
import {Button, Popover, Typography} from "@material-ui/core";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import {makeStyles} from "@material-ui/core/styles";
import {useHistory} from 'react-router-dom';
import {Profile} from "../../index";
import {useIntl} from "react-intl";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import {logout} from "../../../../identity/account/account-service";
import {toast} from "react-toastify";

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
    profile?: Profile
    isProfilePopoverOpen: boolean,
    profilePopoverAnchor: HTMLButtonElement | null,
    closeProfilePopover: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({profile, isProfilePopoverOpen, profilePopoverAnchor, closeProfilePopover}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();

    if (!profile) {
        return null;
    }

    const onSubmit = async () => {
        try {
            await logout();
            history.push(`/login`);
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    };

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
                <Button
                    variant="contained"
                    color="primary"
                    fullWidth={true}
                    className={classes.profilePopoverLogoutButton}
                    startIcon={<ExitToAppIcon/>}
                    onClick={onSubmit}
                >
                    {formatMessage({id: 'logout'})}
                </Button>
            </div>
        </Popover>
    );
};

export default ProfilePopover;
