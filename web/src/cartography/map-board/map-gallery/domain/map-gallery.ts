import {PhotoProps} from "react-photo-gallery";
import {ReactImageGalleryItem} from "react-image-gallery";

export type GalleryItemState = {
    thumbnail: string,
    preview: string,
    width: number,
    height: number,
}

export class GalleryItem {
    private state: {
        thumbnail: string,
        preview: string,
        width: number,
        height: number,
    };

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