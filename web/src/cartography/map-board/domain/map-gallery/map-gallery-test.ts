import {MapGallery, MapGalleryWithMarkerGallery} from "./map-gallery";

export const aGalleryWithoutAsset = () => new MapGallery({
    name: 'map name',
    assets: [],
});

export const aMapGallery = (state = {}) => new MapGallery({
    ...{
        name: 'map name',
        assets: [
            {
                assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            }
        ],
    },
    ...state
});

export const aMapGalleryResponse = (state = {}) => ({
    ...{
        name: 'map name',
        assets: [
            {
                assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            }
        ],
    },
    ...state
});

export const aMapGalleryWithMarkerGallery = (state = {}) => new MapGalleryWithMarkerGallery({
    ...{
        markerGallery: ['b10cbfc6-2d4d-4de9-af74-832dc77db8e5'],
        mapGallery: [
            {
                assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            }
        ],
    },
    ...state
});

export const aMapGalleryWithMarkerGalleryResponse = (state = {}) => ({
    ...{
        markerGallery: ['b10cbfc6-2d4d-4de9-af74-832dc77db8e5'],
        mapGallery: [
            {
                assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            }
        ],
    },
    ...state
});

