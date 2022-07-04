import {AssetCollection, AssetState, MapGallery} from "./map-gallery";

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

describe('Gallery model', () => {
    test('has a map name', async () => {
        const gallery = aMapGallery({name: 'map name'});

        expect(gallery.mapName).toEqual('map name');
    });

    test('should turn a gallery item into thumbnails', async () => {
        const gallery = aMapGallery({
            items: [
                {
                    thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                    assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                    width: 100,
                    height: 200,
                }
            ]
        });

        expect(gallery.thumbnails()).toEqual([
            {
                src: 'http://localhost/map/thumbnail/photo.jpeg',
                key: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                width: 100,
                height: 200,
            }
        ]);
    });

    test('should get the preview url by index', async () => {
        const gallery = aMapGallery({
            items: [
                {
                    assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                    preview: 'http://localhost/map/preview/photo.jpeg',
                }
            ]
        });

        expect(gallery.previews(0)).toEqual('http://localhost/map/preview/photo.jpeg');
    });

    test('should return an empty string if the preview does not exist for the given index', async () => {
        const gallery = aMapGallery({
            items: [
                {
                    assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                }
            ]
        });

        expect(gallery.previews(1)).toEqual('');
    });

    describe('hasAssets method', () => {
        test('should return false if the gallery does not have any assets', async () => {
            const gallery = aGalleryWithoutAsset();

            expect(gallery.hasAssets()).toEqual(false);
        });

        test('should return true if the gallery does not have any assets', async () => {
            const gallery = aMapGallery();

            expect(gallery.hasAssets()).toEqual(true);
        });
    });
});

export const anAsset = (state = {}): AssetState => ({
    ...{
        assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
        thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
        preview: 'http://localhost/map/preview/photo.jpeg',
        width: 100,
        height: 200,
    },
    ...state
});

export const anAssetCollection = (assets: AssetState[] = []) => new AssetCollection(assets);
export const anEmptyAssetCollection = () => anAssetCollection();
export const anAssetCollectionWithAnAsset = () => anAssetCollection([anAsset()]);


describe('Asset collection', () => {
    test('should turn a gallery item into thumbnails', async () => {
        const assetCollection = anAssetCollection([anAsset({
            assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
            thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
            width: 100,
            height: 200,
        })]);

        expect(assetCollection.thumbnails()).toEqual([
            {
                src: 'http://localhost/map/thumbnail/photo.jpeg',
                key: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
                width: 100,
                height: 200,
            }
        ]);
    });

    test('should get the preview url by index', async () => {
        const assetCollection = anAssetCollection([anAsset({
            assetId: 'b10cbfc6-2d4d-4de9-af74-832dc77db8e5',
            preview: 'http://localhost/map/preview/photo.jpeg',
        })]);

        expect(assetCollection.previews(0)).toEqual('http://localhost/map/preview/photo.jpeg');
    });

    test('should return an empty string if the preview does not exist for the given index', async () => {
        const assetCollection = anEmptyAssetCollection();

        expect(assetCollection.previews(12)).toEqual('');
    });

    describe('hasAssets method', () => {
        test('should return false if the gallery does not have any assets', async () => {
            const assetCollection = anEmptyAssetCollection();

            expect(assetCollection.isEmpty()).toEqual(true);
        });

        test('should return true if the gallery does not have any assets', async () => {
            const assetCollection = anAssetCollectionWithAnAsset();

            expect(assetCollection.isEmpty()).toEqual(false);
        });
    });
});