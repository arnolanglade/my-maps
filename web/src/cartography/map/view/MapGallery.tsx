import React, {useState, useEffect, useCallback, createRef, useRef} from 'react';
import {useHistory, useParams} from 'react-router-dom';
import {InteractiveMap, MapListDrawer,} from "./layout";
import {getGallery, getMap,} from '../use-case';
import Dropzone from 'react-dropzone-uploader';
import {
    MapViewport,
    Map,
    Marker,
} from "../domain";
import 'react-map-gl-geocoder/dist/mapbox-gl-geocoder.css'
import {makeStyles} from "@material-ui/core/styles";
import {
    AppBar, Backdrop, Box, Button,
    Divider,
    Drawer,
    IconButton as Icon, Link,
    Toolbar,
    Typography
} from "@material-ui/core";
import {MarkerDetail} from "./layout/MarkerDrawer";
import {Cancel, ChevronLeft, Close, KeyboardBackspace, Photo, PhotoAlbum} from "@material-ui/icons";
import PageLayout from "../../PageLayout";
import {useIntl} from "react-intl";
import 'react-dropzone-uploader/dist/styles.css'
import Gallery from "react-photo-gallery";
import ImageGallery from 'react-image-gallery';
import "react-image-gallery/styles/css/image-gallery.css";
import {indigo} from "@material-ui/core/colors";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    title: {
        padding: theme.spacing(1),
        width: '100%'
    },
    header: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        justifyContent: 'flex-end',
    },
}));

const MapGallery: React.FC = () => {
    const classes = useStyles();
    const history = useHistory();
    const {formatMessage} = useIntl();
    const {mapId} = useParams<{ mapId: string }>()
    const [map, setMap] = useState<Map>();
    const [photos, setPhotos] = useState<{
        src: string,
        key: string,
        width: number,
        height: number
    }[]>();
    const [isMapListDrawerOpen, setMapListDrawerState] = useState<boolean>(false);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetMap = async (): Promise<void> => {
            const map = await getMap(mapId);
            setMap(map);
        }

        getAndSetMap();
    }, [mapId]);

    useEffect(() => {
        if (!mapId) return;

        const getAndSetPhotos = async (): Promise<void> => {
            const photos = await getGallery(mapId);
            setPhotos(photos);
        }

        getAndSetPhotos();
    }, [mapId]);

    const closeGallery = () => history.push(`/maps/${map?.mapId()}`)

    // specify upload params and url for your files
    const getUploadParams = () => { return { url: `/api/maps/${map?.mapId()}/add-photos` } }

    const [currentImage, setCurrentImage] = useState(0);
    const [viewerIsOpen, setViewerIsOpen] = useState('none');
    const galleryRef = useRef<ImageGallery|null>(null);

    const openLightbox = useCallback((event, { index }) => {
        console.error(event)
        console.error(galleryRef)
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
                    onDrawerClosed={() => setMapListDrawerState(false)}
                />

                <div className={classes.header}>
                    <PhotoAlbum fontSize="large"/>
                    <Typography variant="h5" className={classes.title}>
                        {formatMessage({id: 'cartography.photoGallery'})}
                    </Typography>

                    <Button
                        startIcon={<Close/>}
                        onClick={closeGallery}
                    >
                        Close
                    </Button>
                </div>

                <Divider/>

                <Dropzone
                    getUploadParams={getUploadParams}
                    accept="image/*"
                    styles={{ dropzone: { minHeight: 100, maxHeight: 250, width: '80%', marginTop:20, marginBottom: 20, } }}
                />

                {
                    photos &&
                    <>
                        <Box style={{display: viewerIsOpen}}>
                            <ImageGallery
                                ref={galleryRef}
                                onScreenChange={(fullScreen: boolean) => {
                                    if (!fullScreen) {
                                        closeLightbox()
                                    }
                                }}
                                showThumbnails={false}
                                startIndex={currentImage}
                                items={photos?.map((photo: {
                                    src: string,
                                    key: string,
                                    width: number,
                                    height: number
                                }) => {
                                    return {original: photo.src, thumbnail: photo.src, /*originalHeight: photo.height, originalWidth: photo.width*/}
                                })}
                            />
                        </Box>
                        <Gallery photos={photos} onClick={openLightbox}/>
                    </>
                }
            </PageLayout>
        </>
    );
}

export default MapGallery;
/*


const photos = [
    {
        src: "https://source.unsplash.com/2ShvY8Lf6l0/800x599",
        key: "https://source.unsplash.com/2ShvY8Lf6l0/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/Dm-qxdynoEc/800x799",
        key: "https://source.unsplash.com/Dm-qxdynoEc/800x799",
        width: 1,
        height: 1
    },
    {
        src: "https://source.unsplash.com/qDkso9nvCg0/600x799",
        key: "https://source.unsplash.com/qDkso9nvCg0/600x799",
        width: 3,
        height: 4
    },
    {
        src: "https://source.unsplash.com/iecJiKe_RNg/600x799",
        key: "https://source.unsplash.com/iecJiKe_RNg/600x799",
        width: 3,
        height: 4
    },
    {
        src: "https://source.unsplash.com/epcsn8Ed8kY/600x799",
        key: "https://source.unsplash.com/epcsn8Ed8kY/600x799",
        width: 3,
        height: 4
    },
    {
        src: "https://source.unsplash.com/NQSWvyVRIJk/800x599",
        key: "https://source.unsplash.com/NQSWvyVRIJk/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/zh7GEuORbUw/600x799",
        key: "https://source.unsplash.com/zh7GEuORbUw/600x799",
        width: 3,
        height: 4
    },
    {
        src: "https://source.unsplash.com/PpOHJezOalU/800x599",
        key: "https://source.unsplash.com/PpOHJezOalU/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/I1ASdgphUH4/800x599",
        key: "https://source.unsplash.com/I1ASdgphUH4/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/XiDA78wAZVw/600x799",
        key: "https://source.unsplash.com/XiDA78wAZVw/600x799",
        width: 3,
        height: 4
    },
    {
        src: "https://source.unsplash.com/x8xJpClTvR0/800x599",
        key: "https://source.unsplash.com/x8xJpClTvR0/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/u9cG4cuJ6bU/4927x1000",
        key: "https://source.unsplash.com/u9cG4cuJ6bU/4927x1000",
        width: 4927,
        height: 1000
    },
    {
        src: "https://source.unsplash.com/qGQNmBE7mYw/800x599",
        key: "https://source.unsplash.com/qGQNmBE7mYw/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/NuO6iTBkHxE/800x599",
        key: "https://source.unsplash.com/NuO6iTBkHxE/800x599",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/pF1ug8ysTtY/600x400",
        key: "https://source.unsplash.com/pF1ug8ysTtY/600x400",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/A-fubu9QJxE/800x533",
        key: "https://source.unsplash.com/A-fubu9QJxE/800x533",
        width: 4,
        height: 3
    },
    {
        src: "https://source.unsplash.com/5P91SF0zNsI/740x494",
        key: "https://source.unsplash.com/5P91SF0zNsI/740x494",
        width: 4,
        height: 3
    },
];
*/
