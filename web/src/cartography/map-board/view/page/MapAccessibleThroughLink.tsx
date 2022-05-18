import React, {useContext, useEffect, useState} from 'react';
import {AppBar, IconButton, Toolbar, Typography} from "@material-ui/core";
import {ReadOnlyMarkerDrawer} from "../component/map/marker/MarkerDrawer";
import {MapWithMarker} from "../component/map/InteractiveMap";
import {AppContent} from "../../../common";
import MarkerCategoryFilterDrawer from "../component/marker-category/MarkerCategoryFilterDrawer";
import {getMapAccessibleThroughLink} from "../../services/map";
import {Menu} from "@material-ui/icons";
import {Map} from "../../domain/map/map";
import {useParams} from "react-router-dom";
import {InteractiveMapContext, InteractiveMapProvider} from "../component/map/InteractiveMapContext";

const MapAccessibleThroughLink: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <>
            <AppBar>
                <Toolbar>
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
                </Toolbar>
            </AppBar>
            <AppContent>
                <MarkerCategoryFilterDrawer/>
                <ReadOnlyMarkerDrawer/>
                <MapWithMarker hideMapGeocode={true}/>
            </AppContent>
        </>
    );
};

export default () => {
    const [openedMap, setOpenedMap] = useState<Map>();
    const {mapId} = useParams<{ mapId: string }>();

    useEffect(() => {
        (async (): Promise<void> => {
            const map = await getMapAccessibleThroughLink(mapId);
            setOpenedMap(map);
        })();
    }, [mapId]);

    if (!openedMap) {
        return null;
    }

    return (
        <InteractiveMapProvider openedMap={openedMap} isReadOnlyMap={true}>
            <MapAccessibleThroughLink />
        </InteractiveMapProvider>
    );
};
