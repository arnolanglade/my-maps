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
    private items: GalleryItemState[];

    constructor(state: GalleryState) {
        this.mapName = state.name;
        this.items = state.items;
    }

    public thumbnails(): PhotoProps[] {
        return this.items.map((item: GalleryItemState) => ({
            src: item.thumbnail,
            key: item.thumbnail,
            width: item.width,
            height: item.height,
        }));
    }

    public previews(): ReactImageGalleryItem[] {
        return this.items.map((item: GalleryItemState) => ({
            original: item.preview,
            thumbnail: item.thumbnail,
        }));
    }
}
