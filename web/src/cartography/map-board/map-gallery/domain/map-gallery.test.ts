import {MapGallery} from "./map-gallery";

export const aGalleryWithoutMedia = () => new MapGallery({
    name: 'map name',
    items: [],
});

describe('Gallery model', () => {
    test('has a map name', async () => {
        const gallery = new MapGallery({
            name: 'map name',
            items: []
        });

        expect(gallery.mapName).toEqual('map name');
    });

    test('should turn a gallery item into thumbnails', async () => {
        const gallery = new MapGallery({
            name: 'map name',
            items: [
                {
                    thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                    preview: 'http://localhost/map/preview/photo.jpeg',
                    width: 100,
                    height: 200,
                }
            ]
        });
        expect(
            gallery.thumbnails()
        ).toEqual([
            {
                src: 'http://localhost/map/thumbnail/photo.jpeg',
                key: 'http://localhost/map/thumbnail/photo.jpeg',
                width: 100,
                height: 200,
            }
        ]);
    });

    test('should turn a gallery item into previews', async () => {
        const gallery = new MapGallery({
            name: 'map name',
            items: [
                {
                    thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                    preview: 'http://localhost/map/preview/photo.jpeg',
                    width: 100,
                    height: 200,
                }
            ]
        });
        expect(
            gallery.previews()
        ).toEqual([
            {
                original: 'http://localhost/map/preview/photo.jpeg',
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
            }
        ]);
    });

    describe('hasMedia method', () => {
        test('should return false if the gallery does not have any media', async () => {
            const gallery = new MapGallery({
                name: 'map name',
                items: []
            });
            expect(gallery.hasMedia()).toEqual(false);
        });

        test('should return true if the gallery does not have any media', async () => {
            const gallery = new MapGallery({
                name: 'map name',
                items: [
                    {
                        thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                        preview: 'http://localhost/map/preview/photo.jpeg',
                        width: 100,
                        height: 200,
                    }
                ]
            });
            expect(gallery.hasMedia()).toEqual(true);
        });
    });
});