import React, {useContext} from "react";
import {ChevronLeft} from "@material-ui/icons";
import {Divider, Hidden, IconButton as Icon, Paper, styled,} from "@material-ui/core";
import {DrawerHeaderWithTitle, MenuDrawer, useIsMobileDevice} from "../../../../../common";
import {AuthContext} from "../../../../../../application/auth";
import {desktopDrawerWidth} from "../../../../../common/Drawer";
import {MarkerDetail} from "./MarkerDetail";
import {MarkerEditionForm} from "./MarkerEditionForm";
import {InteractiveMapContext} from "../InteractiveMapContext";

const CloseMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <>
            <DrawerHeaderWithTitle>
                <Icon data-testid="close-drawer" onClick={context.closeMarkerDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />
        </>
    );
};

export const mobileMarkerDrawerHeight = 300;
const MarkerDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1300,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        zIndex: 900,
        paddingTop: 119,
    },
}));

const SearchResultDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1300,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        zIndex: 900,
        paddingTop: 119,
    },
}));

export const EditionMarkerDrawer: React.FC<{close?: boolean}> = ({close}) => {
    const context = useContext(InteractiveMapContext);
    const {isPremiumCartographer} = useContext(AuthContext);
    const isMobileDevice = useIsMobileDevice();

    if (close) {
        context.closeMarkerDrawer();
    }

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            PaperProps={{ component : context.searchResult && isMobileDevice ? SearchResultDrawerPaper : MarkerDrawerPaper }}
        >
            <Hidden smUp>
                <CloseMarkerDrawer />
            </Hidden>
        {
            context.openedMarker && (
                context.isMarkerEditionModeEnabled ?
                <MarkerEditionForm
                    data-testid="marker-edition-form"
                    marker={context.openedMarker}
                    markerCategories={context.markerCategories}
                    onCancelMarkerEdition={context.cancelMarkerEdition}
                    onSaveMarker={context.saveMaker}
                /> :
                <MarkerDetail
                    data-testid="marker-detail"
                    marker={context.openedMarker}
                    markerCategories={context.markerCategories}
                    isMarkerActionsDisplayed={true}
                    isPremiumActionsDisplayed={isPremiumCartographer()}
                    onDeleteMarker={context.deleteMarkerFromTheMap}
                    onEnableEditionForm={context.enableMarkerEdition}
                />
            )
        }
        </MenuDrawer>
    );
};

const ReadOnlyDrawerPaper = styled(Paper)(({theme}) => ({
    [theme.breakpoints.down('sm')]: {
        width: '100%',
        zIndex: 1500,
        height: mobileMarkerDrawerHeight,
    },
    [theme.breakpoints.up('sm')]: {
        width: desktopDrawerWidth,
        marginTop: 64,
    },
}));

export const ReadOnlyMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);
    const isMobileDevice = useIsMobileDevice();

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            PaperProps={{ component : ReadOnlyDrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <Icon data-testid="close-drawer" onClick={context.closeMarkerDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />

            {
                context.openedMarker &&
                <MarkerDetail
                    marker={context.openedMarker}
                    markerCategories={context.markerCategories}
                    isMarkerActionsDisplayed={false}
                    isPremiumActionsDisplayed={false}
                />
            }

        </MenuDrawer>
    );
};
