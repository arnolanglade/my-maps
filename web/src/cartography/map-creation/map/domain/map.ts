import {LngLatBounds} from "mapbox-gl";
import {WebMercatorViewport} from "react-map-gl";
import {Cartographer} from "../../cartographer/domain";
import {Marker} from "./marker";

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

export class Map {
    private readonly state: {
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

    public toDataToSubmit(): {
        mapId: string,
        name: string,
        description: string,
        cartographersAllowedToEditMap: string[],
        accessibleThroughLink: boolean,
    } {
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


