import {Gallery} from "./map-gallery";

describe('Gallery model', () => {
    test('it has a map name', async () => {
        const gallery = new Gallery({
            name: 'map name',
            items: []
        });

        expect(gallery.mapName).toEqual('map name');
    });

    test('it turns a gallery item into thumbnails', async () => {
        const gallery = new Gallery({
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

    test('it turns a gallery item into previews', async () => {
        const gallery = new Gallery({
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
});