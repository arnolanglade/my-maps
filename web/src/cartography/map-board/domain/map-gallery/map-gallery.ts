import {AssetCollection} from "./asset";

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
    public readonly assets: AssetCollection;

    constructor(state: MapGalleryState) {
        this.mapName = state.name;
        this.assets = new AssetCollection(state.assets);
    }
}
