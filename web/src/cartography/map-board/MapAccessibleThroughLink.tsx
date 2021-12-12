import React, {useContext} from 'react';
import {AppBar, IconButton, Toolbar, Typography} from "@material-ui/core";
import {ReadOnlyMarkerDrawer} from "./map/MarkerDrawer";
import {InteractiveMapContext, InteractiveMapProvider, MapWithMarker} from "./map/InteractiveMap";
import {AppContent} from "../common";
import MarkerCategoryFilterDrawer from "./marker-category/MarkerCategoryFilterDrawer";
import {getMapAccessibleThroughLink} from "./map/use-cases/map";
import {Menu} from "@material-ui/icons";

const MapName: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <>
            <IconButton
                data-testid="app-bar-menu-button"
                color="inherit"
                aria-label="open drawer"
                onClick={context.openSelectedMarkerCategoriesDrawer}
                edge="start"
            >
                <Menu/>
            </IconButton>
            <Typography variant="h6" noWrap>
                {context.map.name()}
            </Typography>
        </>
    );
};

const MapAccessibleThroughLink: React.FC = () => (
    <InteractiveMapProvider mapProvider={getMapAccessibleThroughLink}>
        <AppBar>
            <Toolbar>
                <MapName />
            </Toolbar>
        </AppBar>
        <AppContent>
            <MarkerCategoryFilterDrawer />
            <ReadOnlyMarkerDrawer />
            <MapWithMarker hideMapGeocode={true} />
        </AppContent>
    </InteractiveMapProvider>
);

export default MapAccessibleThroughLink;

