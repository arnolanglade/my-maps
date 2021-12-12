import {Thumbnail} from "./map-gallery";

describe('Thumbnail model', () => {
    test('it builds a thumbnail from state', async () => {
        expect(
            Thumbnail.fromState({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            })
        ).toEqual(
            new Thumbnail({
                url: 'http://localhost/map/photo.jpeg',
                width: 100,
                height: 200,
            })
        );
    });

    test('it turns a thumbnail into a photo props', async () => {
        const thumbnail = new Thumbnail({
            url: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toPhotoProps()
        ).toEqual({
            src: 'http://localhost/map/photo.jpeg',
            key: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });
    });

    test('it turns a thumbnail into a image gallery item', async () => {
        const thumbnail = new Thumbnail({
            url: 'http://localhost/map/photo.jpeg',
            width: 100,
            height: 200,
        });

        expect(
            thumbnail.toImageGalleryItem()
        ).toEqual({
            original: 'http://localhost/map/photo.jpeg',
            thumbnail: 'http://localhost/map/photo.jpeg',
        });
    });
});