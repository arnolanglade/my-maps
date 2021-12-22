import {GalleryItem} from "./map-gallery";

describe('Thumbnail model', () => {
    test('it builds a thumbnail from state', async () => {
        expect(
            GalleryItem.fromState({
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            })
        ).toEqual(
            new GalleryItem({
                thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
                preview: 'http://localhost/map/preview/photo.jpeg',
                width: 100,
                height: 200,
            })
        );
    });

    test('it turns a thumbnail into a photo props', async () => {
        const thumbnail = new GalleryItem({
            thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
            preview: 'http://localhost/map/preview/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toThumbnailGalleryItem()
        ).toEqual({
            src: 'http://localhost/map/thumbnail/photo.jpeg',
            key: 'http://localhost/map/thumbnail/photo.jpeg',
            width: 100,
            height: 200,
        });
    });

    test('it turns a thumbnail into a image gallery item', async () => {
        const thumbnail = new GalleryItem({
            thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
            preview: 'http://localhost/map/preview/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toSideShowItem()
        ).toEqual({
            original: 'http://localhost/map/preview/photo.jpeg',
            thumbnail: 'http://localhost/map/thumbnail/photo.jpeg',
        });
    });
});