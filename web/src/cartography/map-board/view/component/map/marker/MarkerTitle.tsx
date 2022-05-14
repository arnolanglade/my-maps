import React from "react";
import {Grid, styled} from "@material-ui/core";
import {MarkerIcon} from "../../../../../common";

const MarkerTitleContainer = styled("div")(({theme}) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
    [theme.breakpoints.down('sm')]: {
        minHeight: 48
    },
}));

export const MarkerTitle: React.FC<{ icon: string }> = ({icon, children}) => (
    <MarkerTitleContainer data-testid="marker-title">
        <Grid container alignItems="stretch">
            <Grid item xs={1} style={{textAlign: 'center'}}>
                <MarkerIcon icon={icon}/>
            </Grid>
            <Grid item xs={11}>
                {children}
            </Grid>
        </Grid>
    </MarkerTitleContainer>
);