import {Bounds, WebMercatorViewportOptions} from "viewport-mercator-project";
import {LngLatBounds, LngLat} from "mapbox-gl";
import {WebMercatorViewport} from "react-map-gl";
import {iconSet} from "../component";
import {CategoryAutocompleteOption} from "../category";

export type SearchResultProperties = {
    address?: string,
    category?: string,
    maki?: string
    wikidata?: string
}

export type SearchResult = {
    center: number[],
    id: string,
    place_type: string,
    text: string,
    place_name: string,
    properties: SearchResultProperties
}

export type MapViewport = WebMercatorViewportOptions

export type Map = {
    mapId: string,
    name: string,
    description: string,
    markers: Marker[]
}

export type Marker = {
    markerId: string,
    mapboxId: string,
    icon: string,
    latitude: number,
    longitude: number,
    name: string
    address: string
    color: string,
    categories?: MarkerCategory[],
    addedToMap: boolean,
}

export type MarkerCategory = {
    code: string,
    icon: string,
}

export class SearchResultPropertiesClass {
    private properties: SearchResultProperties;

    constructor(properties: SearchResultProperties) {
        this.properties = properties;
    }

    public extractMarkerCategory(): MarkerCategory[] {
        return this.extractCategories().map((categoryCode: string): MarkerCategory => {
            return {
                code: categoryCode,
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

export class MapClass {
    private state: {
        mapId: string,
        name: string,
        description: string,
        markers: MarkerClass[]
    };

    constructor(state: {
        mapId: string,
        name: string,
        description: string,
        markers: MarkerClass[]
    }) {
        this.state = state;
    }

    public static fromState(state: {
        mapId: string,
        name: string,
        description: string,
        markers?: Marker[]
    }) {
        const markers: MarkerClass[] = state.markers?.map((marker): MarkerClass => new MarkerClass(marker))||[];

        return new MapClass({
            ...state,
            ...{markers: markers}
        });
    }

    public mapId(): string {
        return this.state.mapId;
    }

    public name(): string {
        return this.state.name;
    }

    public description(): string {
        return this.state.description;
    }

    public markers(): MarkerClass[] {
        return this.state.markers;
    }

    public edit(name: string, description: string): MapClass {
        return new MapClass({
            ...this.state,
            ...{name, description},
        });
    }

    public moveMarkerToNewLocation(markerId: string, latitude: number, longitude: number): MapClass {
        return new MapClass({
            ...this.state,
            ...{
                markers: this.state.markers.map((marker: MarkerClass) => {
                    if (marker.isIdentifiedBy(marker.markerId())) {
                        return marker.move(latitude, longitude);
                    }

                    return marker;
                })
            }
        });
    }

    public getMarkerById(markerId: string): MarkerClass {
        const markers = this.state.markers
            .filter((marker: MarkerClass): boolean => marker.markerId() === markerId);
        const numberOfMaker = markers.length;
        const marker = markers.shift();

        if (marker && 1 === numberOfMaker) {
            return marker;
        }

        throw new Error(`The marker ${markerId} does not exist`);
    }

    public getLastAddedMarker(): MarkerClass {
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
            (bounds: LngLatBounds, marker: MarkerClass) => bounds.extend(marker.toLngLat()),
            this.state.markers[0].toLngLatBounds()
        );

        const viewport = new WebMercatorViewport(mapViewPort).fitBounds(
            bounds.toArray() as Bounds,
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

    private hasMarker(): boolean {
        return 0 < this.state.markers.length;
    }

    private hasOnlyOneMarker(): boolean {
        return 1 === this.state.markers.length;
    }
}

export class MarkerClass {
    private state: {
        markerId: string,
        mapboxId: string,
        icon: string,
        latitude: number,
        longitude: number,
        name: string
        address: string
        color: string,
        categories?: MarkerCategory[],
        addedToMap: boolean,
    };

    constructor(
        state: {
            markerId: string,
            mapboxId: string,
            icon: string,
            latitude: number,
            longitude: number,
            name: string
            address: string
            color: string,
            categories?: MarkerCategory[],
            addedToMap: boolean,
        }
    ) {
        this.state = state;
    }

    public static fromSearchResult(searchResult: SearchResult): MarkerClass {
        const searchResultProperties = new SearchResultPropertiesClass(searchResult.properties);

        return new MarkerClass({
            markerId: '',
            mapboxId: searchResult.id,
            latitude: searchResult.center[1],
            longitude: searchResult.center[0],
            icon: searchResultProperties.extractIcon(),
            name: searchResult.text,
            address: searchResult.place_name,
            color: '#f34b21',
            categories: searchResultProperties.extractMarkerCategory(),
            addedToMap: false
        });
    }

    public static fromLocation(latitude: number, longitude: number): MarkerClass {
        return new MarkerClass({
            markerId: '',
            mapboxId: '',
            latitude: latitude,
            longitude: longitude,
            icon: 'marker',
            name: '',
            address: '',
            color: '#f34b21',
            categories: [],
            addedToMap: false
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

    public editName(name: string): MarkerClass {
        return new MarkerClass({
            ...this.state,
            ...{name}
        });
    }

    public color(): string {
        return this.state.color;
    }

    public categories(): MarkerCategory[] {
        return this.state.categories||[];
    }

    public turnCategoriesToCategoryOption(): CategoryAutocompleteOption[] {
        return this.state.categories?.map((category: MarkerCategory) => {
            return {
                code: category.code,
                label: category.code,
                icon: category.icon
            }
        })||[];
    }

    public editCategories(autocompleteOptions: CategoryAutocompleteOption[]): MarkerClass {
        const categories = autocompleteOptions.map((option: CategoryAutocompleteOption) => {
            return {
                code: option.code,
                icon: option.icon
            }
        });

        this.state.icon = iconSet.matchFirstIconCode(categories.map((category: MarkerCategory): string => category.code));

        return new MarkerClass({
            ...this.state,
            ...{categories}
        });
    }

    public address(): string {
        return this.state.address;
    }

    public isAddedToTheMap(): boolean {
        return this.state.addedToMap;
    }

    public edit(name: string, categories: MarkerCategory[]): MarkerClass {
        // TODO: mettre à jour l'icone
        return new MarkerClass({
            ...this.state,
            ...{name, categories},
        });
    }

    public move(latitude: number, longitude: number): MarkerClass {
        return new MarkerClass({
            ...this.state,
            ...{latitude, longitude},
        });
    }

    public isIdentifiedBy(markerId: string): boolean {
        return markerId === this.state.markerId;
    }

    public toDataToSubmit() {
        const categories = this.state.categories?.map((category: MarkerCategory) => category.code)||[];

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