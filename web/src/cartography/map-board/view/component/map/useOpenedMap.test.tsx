import React from 'react';
import {useOpenedMap} from "./InteractiveMap";
import {aMap} from "../../../domain/map/map.test";
import {HttpMock} from "../../../../../setupTests";
import {renderHook, act} from "@testing-library/react-hooks";

describe('useOpenedMap', () => {
    test('should update the map marker categories',  async () => {
        HttpMock.onGet('/categories').reply(200, []);

        const map = aMap()
        const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
        await waitForNextUpdate();

        act(() => {
            result.current.toggleSelectedMarkerCategories(['bar'])
        })

        expect(result.current.selectedMarkerCategories).toEqual(['bar']);
    });
});
