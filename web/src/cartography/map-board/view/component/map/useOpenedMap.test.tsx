import React from 'react';
import {useOpenedMap} from "./InteractiveMap";
import {aMap} from "../../../domain/map/map.test";
import {HttpMock} from "../../../../../setupTests";
import {renderHook, act} from "@testing-library/react-hooks";
import {aMarker} from "../../../domain/map/marker.test";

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

    describe('The marker categories filter drawer', () => {
        test('opening should display the drawer',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openSelectedMarkerCategoriesDrawer()
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(true);
        });

        test('opening should close the marker drawer before opening the marker categories filter drawer',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openSelectedMarkerCategoriesDrawer()
            })

            expect(result.current.openedMarker).toEqual(undefined);
            expect(result.current.searchResult).toEqual(undefined);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        test('closing should hide the drawer',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.closeSelectedMarkerCategoriesDrawer()
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(false);
        });
    });

    describe('A marker', () => {
        test('manual addition should open the marker drawer with te edition mode enabled and add the marker to the map',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const marker = aMarker({markerId: 'custom-marker-id'});
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.addMarkerManually(marker)
            })

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
            expect(result.current.map.getMarkerById('custom-marker-id')).toEqual(marker);
        });

        test('should be draggable when cartographer is editing it (opened marker drawer + edition mode enabled)',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const marker = aMarker({markerId: 'custom-marker-id'});
            const map = aMap();
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(marker);
                result.current.enableMarkerEdition();
            })

            expect(result.current.isDraggableMarker(marker)).toEqual(true);
        });
    });

    describe('The marker drawer', () => {
        test('opening should close other drawers and display the marker information (read only)',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const marker = aMarker({markerId: 'custom-marker-id'});
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(false);
            expect(result.current.isMarkerDrawerOpened()).toEqual(true);
        });

        test('closing should hide marker information, hide search result and disable edition mode',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.closeMarkerDrawer()
            })

            expect(result.current.openedMarker).toEqual(undefined);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
            expect(result.current.searchResult).toEqual(undefined);
            expect(result.current.isMarkerDrawerOpened()).toEqual(false);
        });
    });

    describe('The search result drawer', () => {
        test('opening should display the search result information, display the marker on the map and enable edition mode',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const marker = aMarker();
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openSearchResultDrawer(marker)
            })

            expect(result.current.searchResult).toEqual(marker);
            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
        });
    });

    describe('The marker edition mode', () => {
        test('should be turn to on',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.enableMarkerEdition()
            })

            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
        });

        test('should be turn to aff',  async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.disableMarkerEdition()
            })

            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });
    });
});
