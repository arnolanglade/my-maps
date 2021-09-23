import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { useIntl } from "react-intl";
import {
    MapListDrawer,
} from "./layout";
import {
    getMap, 
    getMapGallery, 
    sendMediaToMapGalleryConfig,
} from '../use-case';
import {
    Map, 
    Thumbnail,
} from "../domain";
import PageLayout from "../../PageLayout";
import {
    AppBar,
    Box,
    Button,
    Tab,
    Tabs,
} from '@material-ui/core';
import { Close } from '@material-ui/icons';
import { TabContext, TabPanel } from '@material-ui/lab';
import Dropzone from 'react-dropzone-uploader';
import ReactImageGallery from 'react-image-gallery';
import Gallery from 'react-photo-gallery';
import 'react-dropzone-uploader/dist/styles.css';
import "react-image-gallery/styles/css/image-gallery.css";

const MapEdition: React.FC = () => {
    const { formatMessage } = useIntl();
    const history = useHistory();
    const { mapId } = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [mapGallery, setMapGallery] = useState<Thumbnail[]>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);
    const [openedTabIndex, setOpenedTabIndex] = useState<string>('mapProperties');
    const [currentImage, setCurrentImage] = useState(0);
    const [viewerIsOpen, setViewerIsOpen] = useState('none');
    const galleryRef = useRef<ReactImageGallery | null>(null);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);

            const mapGallery = await getMapGallery(mapId);
            setMapGallery(mapGallery);
        }

        getAndSetMap();
    }, [mapId]);

    const openLightbox = useCallback((event, { index }) => {
        setCurrentImage(index);
        setViewerIsOpen('block');
        galleryRef?.current?.fullScreen();
    }, []);

    const closeLightbox = () => {
        setCurrentImage(0);
        setViewerIsOpen('none');
    };

    return (
        <>
            <PageLayout
                title={map?.name()}
                onOpenMenu={() => {
                    setMapListDrawerState(!isMapListDrawerOpen);
                }}
            >
                <MapListDrawer
                    isDrawerOpened={isMapListDrawerOpen}
                    onDrawerClose={() => setMapListDrawerState(false)}
                />

                <TabContext value={openedTabIndex}>
                    <AppBar position="static" color="transparent">
                        <Tabs value={openedTabIndex}
                            centered={true}
                            onChange={(event: React.ChangeEvent<{}>, tabIndex: string) => setOpenedTabIndex(tabIndex)}
                            indicatorColor="primary"
                            textColor="primary"
                        >
                            <Tab label={formatMessage({ id: 'cartography.mapProperties' })} value="mapProperties" />
                            <Tab label={formatMessage({ id: 'cartography.mapGallery' })} value="mapGallery" />
                        </Tabs>
                    </AppBar>
                    <TabPanel value="mapProperties">
                        Form
                    </TabPanel>
                    <TabPanel value="mapGallery">
                        <Box sx={{textAlign: 'right'}}>
                            <Button
                                variant="contained"
                                color="default"
                                startIcon={<Close />}
                                onClick={() => { }}
                            >
                                Back to the map
                            </Button>
                        </Box>

                        <Dropzone
                            getUploadParams={() => sendMediaToMapGalleryConfig(map)}
                            accept="image/*"
                            styles={{ dropzone: { minHeight: 100, maxHeight: 250, width: '80%', marginTop: 20, marginBottom: 20, } }}
                        />

                        {
                            mapGallery &&
                            <>
                                <Box style={{ display: viewerIsOpen }}>
                                    <ReactImageGallery
                                        ref={galleryRef}
                                        onScreenChange={(fullScreen: boolean) => {
                                            if (!fullScreen) {
                                                closeLightbox()
                                            }
                                        }}
                                        startIndex={currentImage}
                                        items={mapGallery?.map((thumbnail: Thumbnail) => thumbnail.toImageGalleryItem())}
                                    />
                                </Box>

                                <Gallery
                                    photos={mapGallery?.map((thumbnail: Thumbnail) => thumbnail.toPhotoProps())}
                                    onClick={openLightbox}
                                />
                            </>
                        }

                    </TabPanel>
                </TabContext>
            </PageLayout>
        </>
    );
}

export default MapEdition;

