import {PhotoProps} from "react-photo-gallery";
import {ReactImageGalleryItem} from "react-image-gallery";

export type GalleryItemState = {
    thumbnail: string,
    preview: string,
    width: number,
    height: number,
}

export type GalleryState = {
    name: string,
    items: GalleryItemState[],
}

export class Gallery {
    public readonly mapName: string;
    private media: GalleryItemState[];

    constructor(state: GalleryState) {
        this.mapName = state.name;
        this.media = state.items;
    }

    public thumbnails(): PhotoProps[] {
        return this.media.map((item: GalleryItemState) => ({
            src: item.thumbnail,
            key: item.thumbnail,
            width: item.width,
            height: item.height,
        }));
    }

    public previews(): ReactImageGalleryItem[] {
        return this.media.map((item: GalleryItemState) => ({
            original: item.preview,
            thumbnail: item.thumbnail,
        }));
    }

    public hasMedia(): boolean {
        return this.media.length !== 0;
    }
}
