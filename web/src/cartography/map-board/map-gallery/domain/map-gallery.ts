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

export class GalleryItem {
    private state: GalleryItemState;

    constructor(state: GalleryItemState) {
        this.state = state;
    }

    public static fromState(state: GalleryItemState): GalleryItem {
        return new GalleryItem(state);
    }

    public toThumbnailGalleryItem(): PhotoProps {
        return {
            src: this.state.thumbnail,
            key: this.state.thumbnail,
            width: this.state.width,
            height: this.state.height,
        }
    }

    public toSideShowItem(): ReactImageGalleryItem {
        return {
            original: this.state.preview,
            thumbnail: this.state.thumbnail,
        }
    }
}
