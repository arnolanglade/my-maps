import {LngLatBounds, LngLat} from "mapbox-gl";
import {WebMercatorViewport} from "react-map-gl";
import {iconSet} from "../../component";
import {Category} from "../../admin/markerCategory";
import {Cartographer} from "../../cartographer";
import { ReactImageGalleryItem } from "react-image-gallery";
import { PhotoProps } from "react-photo-gallery";

// Search result

export type SearchResult = {
    center: number[],
    id: string,
    place_type: string,
    text: string,
    place_name: string,
    properties: Properties
}

type Properties = {
    address?: string,
    category?: string,
    maki?: string
    wikidata?: string
}

export class SearchResultProperties {
    private properties: Properties;

    constructor(properties: Properties) {
        this.properties = properties;
    }

    public extractMarkerCategory(): MarkerCategoryState[] {
        return this.extractCategories().map((categoryCode: string): MarkerCategoryState => {
            return {
                code: categoryCode.replace(' ', '-'),
                icon: iconSet.belongToIconSet(categoryCode) ? categoryCode : '',
            }
        });
    }

    public extractIcon(): string {
        return iconSet.matchFirstIconCode(this.extractCategories());
    }

    private extractCategories(): string[] {
        let categories = this.properties.category?.split(',')
            .map((category: string): string => category.trim()) || [];

        if (this.properties.maki) {
            categories = this.removeMakiIconFromCategories(categories);
            categories = this.addMakiIconAsFirstCategory(categories);
        }

        return categories;
    }

    private removeMakiIconFromCategories(categories: string[]): string[] {
        return categories.filter((category: string) => category !== this.properties.maki);
    }

    private addMakiIconAsFirstCategory(categories: string[]): string[] {
        if (!this.properties.maki) {
            return [];
        }

        return [this.properties.maki, ...categories];
    }
}

// Map

export type MapViewport = {
    width: number;
    height: number;
    latitude?: number;
    longitude?: number;
    position?: number[];
    zoom?: number;
    pitch?: number;
    bearing?: number;
    altitude?: number;
    fovy?: number;
    nearZMultiplier?: number;
    farZMultiplier?: number;
};

export type MapState = {
    mapId: string,
    owner: string,
    name: string,
    description: string,
    cartographersAllowedToEditMap: string[],
    accessibleThroughLink: boolean,
    markers: MarkerState[]
}

type MarkerState = {
    markerId: string,
    mapboxId: string,
    icon: string,
    latitude: number,
    longitude: number,
    name: string
    address: string
    description: string
    link: string
    color: string,
    categories?: MarkerCategoryState[],
    addedToMap: boolean,
    hideOnMapAccessibleThroughLink: false
}

export type MarkerCategoryState = {
    code: string,
    icon: string,
}

type MapDataToSubmit = {
    mapId: string,
    name: string,
    description: string,
    cartographersAllowedToEditMap: string[],
    accessibleThroughLink: boolean,
}

export class Map {
    private state: {
        mapId: string,
        owner: string,
        name: string,
        description: string,
        cartographersAllowedToEditMap: string[],
        accessibleThroughLink: boolean,
        markers: Marker[]
    };

    constructor(state: {
        mapId: string,
        owner: string,
        name: string,
        description: string,
        cartographersAllowedToEditMap: string[],
        accessibleThroughLink: boolean,
        markers: Marker[]
    }) {
        this.state = state;
    }

    public static create(): Map {
        return new Map({
            mapId: '',
            owner: '',
            name: '',
            description: '',
            cartographersAllowedToEditMap: [],
            accessibleThroughLink: false,
            markers: []
        });
    }

    public static fromState(state: MapState): Map {
        const markers: Marker[] = state.markers?.map((marker): Marker => new Marker(marker))||[];

        return new Map({
            ...state,
            ...{
                markers: markers,
            }
        });
    }

    public mapId(): string {
        return this.state.mapId;
    }

    public name(): string {
        return this.state.name;
    }

    public editName(name: string): Map {
        return new Map({
            ...this.state,
            ...{name},
        });
    }

    public description(): string {
        return this.state.description;
    }

    public editDescription(description: string): Map {
        return new Map({
            ...this.state,
            ...{description},
        });
    }

    public accessibleThroughLink(): boolean {
        return this.state.accessibleThroughLink;
    }

    public editAccessibleThroughLink(accessibleThroughLink: boolean): Map {
        return new Map({
            ...this.state,
            ...{accessibleThroughLink},
        });
    }

    public extractCartographersWithout(excludedCartographer?: string): Cartographer[] {
        return [...this.state.cartographersAllowedToEditMap, this.state.owner]
            .filter((cartographer: string) => cartographer !== excludedCartographer)
            .map((cartographer: string): Cartographer => {
                return {
                    username: cartographer,
                }
            }
        );
    }

    public cartographersAllowedToEditMap(): Cartographer[] {
        return this.state.cartographersAllowedToEditMap.map(
            (cartographer: string): Cartographer => {
                return {
                    username: cartographer,
                }
            }
        );
    }

    public isOwnedBy(cartographer?: string): boolean {
        return this.state.owner === cartographer;
    }

    public editCartographersAllowedToEditMap(cartographers: Cartographer[]): Map {
        const cartographer = cartographers.map((cartographer: Cartographer): string => cartographer.username);

        return new Map({
            ...this.state,
            ...{cartographersAllowedToEditMap: cartographer},
        });
    }

    public markers(): Marker[] {
        return this.state.markers;
    }

    public edit(
        name: string,
        description: string,
        cartographersAllowedToEditMap: string[],
        accessibleThroughLink: boolean,

    ): Map {
        return new Map({
            ...this.state,
            ...{name, description, cartographersAllowedToEditMap, accessibleThroughLink},
        });
    }

    public moveMarkerToNewLocation(markerId: string, latitude: number, longitude: number): Map {
        return new Map({
            ...this.state,
            ...{
                markers: this.state.markers.map((marker: Marker) => {
                    if (marker.isIdentifiedBy(markerId)) {
                        return marker.move(latitude, longitude);
                    }

                    return marker;
                })
            }
        });
    }

    public getMarkerById(markerId: string): Marker {
        const markers = this.state.markers
            .filter((marker: Marker): boolean => marker.markerId() === markerId);
        const numberOfMaker = markers.length;
        const marker = markers.shift();

        if (marker && 1 === numberOfMaker) {
            return marker;
        }

        throw new Error(`The marker ${markerId} does not exist`);
    }

    public getLastAddedMarker(): Marker {
        const marker = this.state.markers
            .slice(-1)
            .pop();

        if (marker) {
            return marker;
        }

        throw new Error('Impossible to get the last marker');
    }

    public refreshViewport(mapViewPort: MapViewport): MapViewport {
        if (!this.hasMarker()) {
            return {
                ...mapViewPort,
                ...{
                    latitude: 46.2276,
                    longitude: 2.2137,
                    zoom: 5
                }
            }
        }

        const bounds = this.state.markers.reduce(
            (bounds: LngLatBounds, marker: Marker) => bounds.extend(marker.toLngLat()),
            this.state.markers[0].toLngLatBounds()
        );

        const viewport = new WebMercatorViewport(mapViewPort).fitBounds(
            bounds.toArray() as [[number, number], [number, number]],
            {
                padding: 100,
            }
        );

        return {
            longitude: viewport.longitude,
            latitude: viewport.latitude,
            zoom: this.hasOnlyOneMarker() ? 10 : viewport.zoom,
            pitch: viewport.pitch,
            bearing: viewport.bearing,
            altitude: viewport.altitude,
            width: viewport.width,
            height: viewport.height,
        };
    }

    public isIdentifiedBy(mapId: string): boolean {
        return mapId === this.state.mapId;
    }

    public toDataToSubmit(): MapDataToSubmit {
        return {
            mapId: this.state.mapId,
            name: this.state.name,
            description: this.state.description,
            cartographersAllowedToEditMap: this.state.cartographersAllowedToEditMap,
            accessibleThroughLink: this.state.accessibleThroughLink,
        };
    }

    private hasMarker(): boolean {
        return 0 < this.state.markers.length;
    }

    private hasOnlyOneMarker(): boolean {
        return 1 === this.state.markers.length;
    }
}

type MarkerDataToSubmit = {
    markerId: string,
    mapboxId: string,
    icon: string,
    latitude: number,
    longitude: number,
    name: string
    address: string
    description: string
    link: string
    color: string,
    categories: string[],
    addedToMap: boolean,
}

export class Marker {
    private state: {
        markerId: string,
        mapboxId: string,
        icon: string,
        latitude: number,
        longitude: number,
        name: string,
        address: string,
        description: string,
        link: string,
        color: string,
        categories?: MarkerCategoryState[],
        addedToMap: boolean,
        hideOnMapAccessibleThroughLink: boolean,
    };

    constructor(
        state: {
            markerId: string,
            mapboxId: string,
            icon: string,
            latitude: number,
            longitude: number,
            name: string,
            address: string,
            description: string,
            link: string,
            color: string,
            categories?: MarkerCategoryState[],
            addedToMap: boolean,
            hideOnMapAccessibleThroughLink: boolean,
        }
    ) {
        this.state = state;
    }

    public static fromSearchResult(searchResult: SearchResult): Marker {
        const searchResultProperties = new SearchResultProperties(searchResult.properties);

        return new Marker({
            markerId: '',
            mapboxId: searchResult.id,
            latitude: searchResult.center[1],
            longitude: searchResult.center[0],
            icon: searchResultProperties.extractIcon(),
            name: searchResult.text,
            address: searchResult.place_name,
            description: '',
            link: '',
            color: '#f34b21',
            categories: searchResultProperties.extractMarkerCategory(),
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });
    }

    public static fromLocation(latitude: number, longitude: number): Marker {
        return new Marker({
            markerId: '',
            mapboxId: '',
            latitude: latitude,
            longitude: longitude,
            icon: 'marker',
            name: '',
            address: '',
            description: '',
            link: '',
            color: '#f34b21',
            categories: [],
            addedToMap: false,
            hideOnMapAccessibleThroughLink: false
        });
    }

    public markerId(): string {
        return this.state.markerId;
    }

    public latitude(): number {
        return this.state.latitude;
    }

    public longitude(): number {
        return this.state.longitude;
    }

    public icon(): string {
        return this.state.icon;
    }

    public name(): string {
        return this.state.name;
    }

    public editName(name: string): Marker {
        return new Marker({
            ...this.state,
            ...{name}
        });
    }

    public color(): string {
        return this.state.color;
    }

    public categories(): MarkerCategoryState[] {
        return this.state.categories||[];
    }

    public turnMarkerCategoriesToCategories(): Category[] {
        return this.state.categories?.map((category: MarkerCategoryState): Category => {
            return new Category({
                code: category.code,
                icon: category.icon
            });
        })||[];
    }

    public editCategories(selectedCategories: Category[]): Marker {
        const categories = selectedCategories.map((category: Category) => {
            return {
                code: category.code,
                icon: category.icon
            }
        });

        this.state.icon = iconSet.matchFirstIconCode(categories.map((category: MarkerCategoryState): string => category.code));

        return new Marker({
            ...this.state,
            ...{categories}
        });
    }

    public address(): string {
        return this.state.address;
    }

    public editAddress(address: string): Marker {
        return new Marker({
            ...this.state,
            ...{address}
        });
    }

    public description(): string {
        return this.state.description;
    }

    public editDescription(description: string): Marker {
        return new Marker({
            ...this.state,
            ...{description}
        });
    }

    public link(): string {
        return this.state.link;
    }

    public editLink(link: string): Marker {
        return new Marker({
            ...this.state,
            ...{link}
        });
    }

    public hideOnMapAccessibleThroughLink(): boolean {
        return this.state.hideOnMapAccessibleThroughLink;
    }

    public editHideOnMapAccessibleThroughLink(hideOnMapAccessibleThroughLink: boolean): Marker {
        return new Marker({
            ...this.state,
            ...{hideOnMapAccessibleThroughLink: hideOnMapAccessibleThroughLink}
        });
    }

    public isAddedToTheMap(): boolean {
        return this.state.addedToMap;
    }

    public move(latitude: number, longitude: number): Marker {
        return new Marker({
            ...this.state,
            ...{latitude, longitude},
        });
    }

    public isIdentifiedBy(markerId: string): boolean {
        return markerId === this.state.markerId;
    }

    public toDataToSubmit(): MarkerDataToSubmit {
        const categories = this.state.categories?.map((category: MarkerCategoryState): string => category.code)||[];

        return {
            ...this.state,
            ...{categories: categories}
        };
    }

    public toLngLatBounds(): LngLatBounds {
        return new LngLatBounds(
            [this.state.longitude, this.state.latitude],
            [this.state.longitude, this.state.latitude]
        );
    }

    public toLngLat(): LngLat {
        return new LngLat(this.state.longitude, this.state.latitude);
    }
}

// Map Gallery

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

    public toPhotoProps(): PhotoProps
    {
        return {
            src: this.state.url,
            key: this.state.url,
            width: this.state.width,
            height: this.state.height,
        }
    }

    public toImageGalleryItem(): ReactImageGalleryItem
    {
        return {
            original: this.state.url,
            thumbnail: this.state.url,
        }
    }
}
