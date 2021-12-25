import {PhotoProps} from "react-photo-gallery";
import {ReactImageGalleryItem} from "react-image-gallery";

export type MediaState = {
    thumbnail: string,
    preview: string,
    width: number,
    height: number,
}

export type MapGalleryState = {
    name: string,
    items: MediaState[],
}

export class MapGallery {
    public readonly mapName: string;
    private media: MediaState[];

    constructor(state: MapGalleryState) {
        this.mapName = state.name;
        this.media = state.items;
    }

    public thumbnails(): PhotoProps[] {
        return this.media.map((item: MediaState) => ({
            src: item.thumbnail,
            key: item.thumbnail,
            width: item.width,
            height: item.height,
        }));
    }

    public previews(): ReactImageGalleryItem[] {
        return this.media.map((item: MediaState) => ({
            original: item.preview,
            thumbnail: item.thumbnail,
        }));
    }

    public hasMedia(): boolean {
        return this.media.length !== 0;
    }
}
