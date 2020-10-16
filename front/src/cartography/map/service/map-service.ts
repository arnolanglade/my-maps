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
    name: string,
    markers: Marker[]
};

export const getMap = (): MapService => {
    return {
        name : 'Edimbourg',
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
    }
}

export type MapList = {
    name: string,
    url: string // url or id ?
}

export const getMapList = (): MapList[] => {
    return [
        {
            name: 'Voyage au Portugal',
            url: 'http://url.com/ca5c4290-3223-4fd7-b884-a5094721a969'
        },
        {
            name: 'Bons plans sur Nantes',
            url: 'http://url.com/4b6de399-9c23-4bb8-8021-cc1596b0ffd7'
        },
        {
            name: 'Spots Skate Bordeaux',
            url: 'http://url.com/c1d544b2-631a-4c92-970b-83ba06f1ab07'
        },
        {
            name: 'Spot Landes',
            url: 'http://url.com/70b62213-1c2c-4ef7-86e3-03a5cb4d1a28'
        },
    ];
}

export const createNewMap = (name: string) => {

}
