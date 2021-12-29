import {PhotoProps} from "react-photo-gallery";
import {ReactImageGalleryItem} from "react-image-gallery";

export type AssetState = {
    thumbnail: string,
    preview: string,
    width: number,
    height: number,
}

export type MapGalleryState = {
    name: string,
    assets: AssetState[],
}

export class MapGallery {
    public readonly mapName: string;
    private assets: AssetState[];

    constructor(state: MapGalleryState) {
        this.mapName = state.name;
        this.assets = state.assets;
    }

    public thumbnails(): PhotoProps[] {
        return this.assets.map((item: AssetState) => ({
            src: item.thumbnail,
            key: item.thumbnail,
            width: item.width,
            height: item.height,
        }));
    }

    public previews(): ReactImageGalleryItem[] {
        return this.assets.map((item: AssetState) => ({
            original: item.preview,
            thumbnail: item.thumbnail,
        }));
    }

    public hasAssets(): boolean {
        return this.assets.length !== 0;
    }
}
