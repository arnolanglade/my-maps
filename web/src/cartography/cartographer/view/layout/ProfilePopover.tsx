import React, {MouseEvent, useEffect, useState} from "react";
import {Button, Popover, Typography} from "@material-ui/core";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import {makeStyles} from "@material-ui/core/styles";
import {useHistory} from 'react-router-dom';
import {getProfile, Profile} from "../../index";
import {useIntl} from "react-intl";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import {logout} from "../../../../identity/account/account-service";
import {toast} from "react-toastify";

const useStyles = makeStyles((theme) => ({
    profilePopoverLogoutButton: {
        marginTop: 30,
        textAlign: 'center'
    },
    profilePopover: {
        padding: theme.spacing(2),
        width: 250,
        textAlign: 'center'
    },
}));

const ProfilePopover: React.FC<{
    isProfilePopoverOpen: boolean,
    profilePopoverAnchor: HTMLButtonElement | null,
    closeProfilePopover: (event: MouseEvent<HTMLButtonElement>) => void
}> = ({isProfilePopoverOpen, profilePopoverAnchor, closeProfilePopover}) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();
    const [profile, setProfile] = useState<Profile>();

    useEffect(() => {
        const getAndSetProfile = async (): Promise<void> => {
            const profile = await getProfile();
            setProfile(profile);
        }

        getAndSetProfile();
    }, []);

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
                <Typography variant={"h5"}>{profile?.username}</Typography>
                {profile?.email}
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
