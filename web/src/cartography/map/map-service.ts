import HttpClient from "../../application/HttpClient";

const httpClient: HttpClient = new HttpClient();

export type Marker = {
    id: string,
    icon: string,
    latitude: number,
    longitude: number,
    place: {
        name: string
        description: string
    },
};

export type MapService = {
    id: string,
    name: string,
    markers: Marker[]
};

export const getMap = (mapId: string): MapService => {
    const maps: {[key:string]: MapService} = {
        'ca5c4290-3223-4fd7-b884-a5094721a969': {
            id: 'ca5c4290-3223-4fd7-b884-a5094721a969',
            name: 'Edimbourg',
            markers: [
                {
                    id: '1',
                    icon: 'park',
                    latitude: 55.94684,
                    longitude: -3.19286,
                    place: {
                        name: 'GREYFRIARS KIRKYARD',
                        description: 'C\'est un restaurant cool',
                    },
                },
                {
                    id: '2',
                    icon: 'restaurant',
                    latitude: 55.9505080,
                    longitude: -3.1843266,
                    place: {
                        name: 'THE WORLD\'S END',
                        description: 'C\'est un restaurant cool',
                    },
                },
            ]
        },
        '4b6de399-9c23-4bb8-8021-cc1596b0ffd7': {
            id: '4b6de399-9c23-4bb8-8021-cc1596b0ffd7',
            name: 'Bons plans sur Nantes',
            markers: [
                {
                    id: '2',
                    icon: 'restaurant',
                    latitude: 55.9505080,
                    longitude: -3.1843266,
                    place: {
                        name: 'THE WORLD\'S END',
                        description: 'C\'est un restaurant cool',
                    },
                },
            ]
        },
        'c1d544b2-631a-4c92-970b-83ba06f1ab07': {
            id: 'c1d544b2-631a-4c92-970b-83ba06f1ab07',
            name: 'Spots Skate Bordeaux',
            markers: [
                {
                    id: '1',
                    icon: 'park',
                    latitude: 55.94684,
                    longitude: -3.19286,
                    place: {
                        name: 'GREYFRIARS KIRKYARD',
                        description: 'C\'est un restaurant cool',
                    },
                },
            ]
        },
        '70b62213-1c2c-4ef7-86e3-03a5cb4d1a28': {
            id: '70b62213-1c2c-4ef7-86e3-03a5cb4d1a28',
            name: 'Spot Landes',
            markers: []
        },
    };

    return maps[mapId];
}

export type MapList = {
    id: string,
    name: string,
}

export const getMapList = (): MapList[] => {
    return [
        {
            id: 'ca5c4290-3223-4fd7-b884-a5094721a969',
            name: 'Edimbourg',
        },
        {
            id: '4b6de399-9c23-4bb8-8021-cc1596b0ffd7',
            name: 'Bons plans sur Nantes',
        },
        {
            id: 'c1d544b2-631a-4c92-970b-83ba06f1ab07',
            name: 'Spots Skate Bordeaux',
        },
        {
            id: '70b62213-1c2c-4ef7-86e3-03a5cb4d1a28',
            name: 'Spot Landes',
        },
    ];
}

export const createNewMap = async (name: string) => {
    await httpClient.post(`/maps`, {
        name,
    });
}
