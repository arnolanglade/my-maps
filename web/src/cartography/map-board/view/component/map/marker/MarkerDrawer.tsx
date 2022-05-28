import React, {useContext} from "react";
import {ChevronLeft} from "@mui/icons-material";
import {Divider, Hidden, IconButton as Icon} from "@mui/material";
import {DrawerHeaderWithTitle, MenuDrawer, useIsMobileDevice} from "../../../../../common";
import {AuthContext} from "../../../../../../application/auth";
import {MarkerDetail, MarkerDetailHeader, MarkerDetailProperties} from "./MarkerDetail";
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

export const EditionMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);
    const {isPremiumCartographer} = useContext(AuthContext);
    const isMobileDevice = useIsMobileDevice();

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            onClose={() => {}} onOpen={() => {}}
            sx={{
                '& .MuiDrawer-paper': {
                    height: {
                        xs: mobileMarkerDrawerHeight,
                        sm: '100%',
                    },
                    paddingTop: {
                        sm: '56px'
                    },
                    zIndex: {
                        xs: 1300,
                        sm: 900,
                    },
                }
            }}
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
                    isPremiumActionsDisplayed={isPremiumCartographer()}
                    onDeleteMarker={context.deleteMarker}
                    onEnableEditionForm={context.enableMarkerEdition}
                />
            )
        }
        </MenuDrawer>
    );
};

export const ReadOnlyMarkerDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);
    const isMobileDevice = useIsMobileDevice();

    return (
        <MenuDrawer
            anchor={isMobileDevice ? 'bottom' : 'left'}
            open={context.isMarkerDrawerOpened()}
            onClose={() => {}} onOpen={() => {}}
            sx={{
                '& .MuiDrawer-paper': {
                    height: {
                        xs: mobileMarkerDrawerHeight,
                        sm: '100%',
                    },
                }
            }}
        >
            <DrawerHeaderWithTitle>
                <Icon data-testid="close-drawer" onClick={context.closeMarkerDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>
            <Divider />

            {
                context.openedMarker &&
                <span data-testid="marker-detail">
                    <MarkerDetailHeader
                        marker={context.openedMarker}
                        markerCategories={context.markerCategories}
                    />
                    <MarkerDetailProperties
                        marker={context.openedMarker}
                        markerCategories={context.markerCategories}
                    />
                </span>
            }
        </MenuDrawer>
    );
};
