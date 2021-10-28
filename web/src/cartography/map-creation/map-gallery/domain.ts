import {PhotoProps} from "react-photo-gallery";
import {ReactImageGalleryItem} from "react-image-gallery";

export type ThumbnailState = {
    url: string,
    width: number,
    height: number,
}

export class Thumbnail {
    private state: {
        url: string,
        width: number,
        height: number,
    };

    constructor(state: {
        url: string,
        width: number,
        height: number,
    }) {
        this.state = state;
    }

    public static fromState(state: {
        url: string,
        width: number,
        height: number,
    }): Thumbnail {
        return new Thumbnail(state);
    }

    public toPhotoProps(): PhotoProps {
        return {
            src: this.state.url,
            key: this.state.url,
            width: this.state.width,
            height: this.state.height,
        }
    }

    public toImageGalleryItem(): ReactImageGalleryItem {
        return {
            original: this.state.url,
            thumbnail: this.state.url,
        }
    }
}