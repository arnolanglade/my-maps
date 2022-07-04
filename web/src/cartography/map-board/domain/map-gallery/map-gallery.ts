import {PhotoProps} from "react-photo-gallery";

export type AssetState = {
    assetId: string,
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
            key: item.assetId,
            width: item.width,
            height: item.height,
        }));
    }

    public previews(index: number): string {
        return this.assets[index]?.preview || ''
    }

    public hasAssets(): boolean {
        return this.assets.length !== 0;
    }
}

export type Asset = {
    assetId: string,
    thumbnail: string,
    preview: string,
    width: number,
    height: number,
}

export class AssetCollection {
    private assets: Asset[];

    constructor(assets: Asset[]) {
        this.assets = assets;
    }

    public thumbnails(): PhotoProps[] {
        return this.assets.map((asset: Asset) => ({
            src: asset.thumbnail,
            key: asset.assetId,
            width: asset.width,
            height: asset.height,
        }));
    }

    public previews(index: number): string {
        return this.assets[index]?.preview || ''
    }

    public isEmpty(): boolean {
        return this.assets.length === 0;
    }
}
