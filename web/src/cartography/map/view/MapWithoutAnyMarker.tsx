import React, {useState} from 'react';
import {MapListDrawer, InteractiveMap} from "./layout";
import {MapViewport,} from "../domain/map";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import PageLayout from "../../PageLayout";

const MapWithoutAnyMarker: React.FC = () => {
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [mapViewport, setMapViewport] = useState<MapViewport>({
        width: 500,
        height: 500,
        latitude: 46.2276,
        longitude: 2.2137,
        zoom: 5,
    });

    return (
        <PageLayout
            onOpenMenu={() => {
                setMapListDrawerState(!isMapListDrawerOpen);
            }}
        >
            <MapListDrawer
                isDrawerOpened={isMapListDrawerOpen}
                onDrawerClose={() => setMapListDrawerState(false)}
            />

            <InteractiveMap
                mapViewport={mapViewport}
                isEditModeEnabled={true}
                isReadOnlyModeEnabled={true}
                onViewportChange={setMapViewport}
            />
        </PageLayout>
    );
}

export default MapWithoutAnyMarker;

