import React, {ReactNode} from "react";
import {useIntl} from "react-intl";
import {Avatar, IconButton as Button, Tooltip} from "@mui/material";
import { makeStyles } from '@mui/styles';
import {Theme} from "@mui/material/styles";

const useStyles = makeStyles((theme: Theme) => ({
    avatar: {
        background: theme.palette.primary.main,
    },
    button: {
        padding: 6
    },
}));

const IconButton: React.FC<{
    title: string,
    children: ReactNode
    placement?: 'bottom-end' | 'bottom-start' | 'bottom' | 'left-end' | 'left-start' | 'left' | 'right-end' | 'right-start' | 'right' | 'top-end' | 'top-start' | 'top',
    edge?: 'start' | 'end' | false;
    id?: string,
    onClick?: () => void
}> = ({title, children, placement= 'bottom', edge, id= '', onClick}) => {
    const {formatMessage} = useIntl();
    const classes = useStyles();

    return (
        <Tooltip
            title={formatMessage({id: title})}
            placement={placement}
            arrow
        >
            <Button
                edge={edge||false}
                onClick={onClick}
                data-testid={id}
                className={classes.button}
            >
                <Avatar className={classes.avatar}>
                    {children}
                </Avatar>
            </Button>
        </Tooltip>
    );
};

export default IconButton;
