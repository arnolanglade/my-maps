import React, {useContext} from 'react';
import {AppBar, Toolbar, Typography} from "@material-ui/core";
import {ReadOnlyMarkerDrawer} from "./map/MarkerDrawer";
import {InteractiveMapContext, InteractiveMapProvider, MapWithMarker} from "./map/InteractiveMap";
import {AppContent} from "../common";

const MapName: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <Typography variant="h6" noWrap>
            {context.map.name()}
        </Typography>
    );
};

const MapAccessibleThroughLink: React.FC = () => (
    <InteractiveMapProvider>
        <AppBar>
            <Toolbar>
                <MapName />
            </Toolbar>
        </AppBar>
        <AppContent>
                <ReadOnlyMarkerDrawer />
                <MapWithMarker hideMapGeocode={true} />

        </AppContent>
    </InteractiveMapProvider>
);

export default MapAccessibleThroughLink;

