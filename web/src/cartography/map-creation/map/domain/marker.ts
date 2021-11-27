import {SearchResult, SearchResultProperties} from "./search-result";
import {iconSet} from "../../../common";
import {LngLat, LngLatBounds} from "mapbox-gl";
import {MarkerCategoryState} from "./map";
import {Category} from "../../marker-category/domain";

export class Marker {
    private readonly state: {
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
        addedAt: string,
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
            icon: searchResultProperties.extractIcon(),
            name: searchResult.text,
            address: searchResult.place_name,
            description: '',
            link: '',
            color: '#f34b21',
            categories: searchResultProperties.extractMarkerCategory(),
            addedToMap: false,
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
            icon: 'marker',
            name: '',
            address: '',
            description: '',
            link: '',
            color: '#f34b21',
            categories: [],
            addedToMap: false,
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

    public editMarker(key: string, value: string|Category[]): Marker {
        let propertyValue;
        if (key === 'categories') {
            propertyValue = (value as Category[]).map((category: Category) => {
                return {
                    code: category.code,
                    icon: category.icon
                }
            });

            this.state.icon = iconSet.matchFirstIconCode(propertyValue.map((category: MarkerCategoryState): string => category.code));
        } else {
            propertyValue = value
        }

        return new Marker({
            ...this.state,
            ...{[key]: propertyValue}
        });
    }

    public color(): string {
        return this.state.color;
    }

    public categories(): MarkerCategoryState[] {
        return this.state.categories || [];
    }

    public turnMarkerCategoriesToCategories(): Category[] {
        return this.state.categories?.map((category: MarkerCategoryState): Category => {
            return new Category({
                code: category.code,
                icon: category.icon
            });
        }) || [];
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

    public isIdentifiedBy(markerId?: string): boolean {
        return markerId === this.state.markerId;
    }

    public toDataToSubmit(): {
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
        hideOnMapAccessibleThroughLink: boolean,
    } {
        const categories = this.state.categories?.map((category: MarkerCategoryState): string => category.code) || [];

        const toDataToSubmit = {
            ...this.state,
            ...{categories: categories}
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