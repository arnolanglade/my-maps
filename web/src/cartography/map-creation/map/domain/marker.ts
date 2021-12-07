import {SearchResult, SearchResultProperties} from "./search-result";
import {LngLat, LngLatBounds} from "mapbox-gl";
import {Category} from "../../marker-category/domain";

export class Marker {
    private readonly state: {
        markerId: string,
        mapboxId: string,
        latitude: number,
        longitude: number,
        name: string,
        address: string,
        description: string,
        link: string,
        categories: string[],
        hideOnMapAccessibleThroughLink: boolean,
        addedAt: string,
    };

    constructor(
        state: {
            markerId: string,
            mapboxId: string,
            latitude: number,
            longitude: number,
            name: string,
            address: string,
            description: string,
            link: string,
            categories: string[],
            hideOnMapAccessibleThroughLink: boolean,
            addedAt: string,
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
            name: searchResult.text,
            address: searchResult.place_name,
            description: '',
            link: '',
            categories: searchResultProperties.extractCategories(),
            hideOnMapAccessibleThroughLink: false,
            addedAt: '',
        });
    }

    public static fromLocation(latitude: number, longitude: number): Marker {
        return new Marker({
            markerId: '',
            mapboxId: '',
            latitude: latitude,
            longitude: longitude,
            name: '',
            address: '',
            description: '',
            link: '',
            categories: [],
            hideOnMapAccessibleThroughLink: false,
            addedAt: '',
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
        return 'marker';
    }

    public name(): string {
        return this.state.name;
    }

    public address(): string {
        return this.state.address;
    }

    public description(): string {
        return this.state.description;
    }

    public link(): string {
        return this.state.link;
    }

    public color(): string {
        return '#FF0000';
    }

    public categories(): string[] {
        return this.state.categories;
    }

    public hideOnMapAccessibleThroughLink(): boolean {
        return this.state.hideOnMapAccessibleThroughLink;
    }

    public isAddedToTheMap(): boolean {
        return this.state.markerId !== '';
    }

    public isIdentifiedBy(markerId?: string): boolean {
        return markerId === this.state.markerId;
    }

    public editMarker(key: string, value: string|Category[]|boolean): Marker {
        let propertyValue;
        if (key === 'categories') {
            propertyValue = (value as Category[]).map((category: Category): string => category.code);
        } else {
            propertyValue = value
        }

        return new Marker({
            ...this.state,
            ...{[key]: propertyValue}
        });
    }

    public move(latitude: number, longitude: number): Marker {
        return new Marker({
            ...this.state,
            ...{latitude, longitude},
        });
    }

    public turnMarkerCategoriesToCategories(): Category[] {
        return this.state.categories.map((category: string): Category => {
            return new Category({
                code: category,
                icon: '',
                iconColor: '',
            });
        }) || [];
    }

    public toDataToSubmit(): {
        markerId: string,
        mapboxId: string,
        latitude: number,
        longitude: number,
        name: string
        address: string
        description: string
        link: string
        categories: string[],
        hideOnMapAccessibleThroughLink: boolean,
    } {
        const toDataToSubmit = {
            ...this.state,
        };

        delete toDataToSubmit.addedAt;

        return toDataToSubmit;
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

    public addedAt(): Date {
        return new Date(this.state.addedAt);
    }
}