import React from 'react';
import {useOpenedMap} from "./InteractiveMap";
import {aMap, aMapResponse} from "../../../domain/map/map.test";
import {HttpMock} from "../../../../../setupTests";
import {renderHook, act} from "@testing-library/react-hooks";
import {aMarker, aMarkerResponse} from "../../../domain/map/marker.test";
import {errorNotification, successNotification} from "../../../../../application/notifications";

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

        test('should be turn to off',  async () => {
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

    describe('Marker addition', () => {
        // todo: wee should give the marker to addMarkerToTheMap instead of openMarkerDrawer
        test('the cartographer should be notified when the marker has been well added',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/add-markers').reply(200, aMapResponse());

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker())
            })

            result.current.addMarkerToTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenAddedToMap'));
        });

        test('the cartographer should be notified when something wrong has happened during the addition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/add-markers').reply(500);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker())
            })

            result.current.addMarkerToTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('the marker drawer should be opened (read only mode) after an addition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/add-markers').reply(200, aMapResponse({
                markers: [aMarkerResponse()]
            }));

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            const marker = aMarker();
            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            result.current.addMarkerToTheMap();
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        // todo: refresh
    });

    describe('Marker edition', () => {
        // todo: wee should give the marker to editMarkerOnTheMap instead of openMarkerDrawer
        test('the cartographer should be notified when the marker has been well edited',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/edit-markers').reply(200, aMapResponse());

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker())
            })

            result.current.editMarkerOnTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenEdited'));
        });

        test('the cartographer should be notified when something wrong has happened during the edition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/edit-markers').reply(500);

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker())
            })

            result.current.editMarkerOnTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('the marker drawer should remain opened (read only mode) after an edition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/edit-markers').reply(200, aMapResponse({
                markers: [aMarkerResponse()]
            }));

            const map = aMap()
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            const marker = aMarker();
            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            result.current.editMarkerOnTheMap();
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        // todo: refresh
    });

    describe('Marker deletion', () => {
        // todo: wee should give the marker to editMarkerOnTheMap instead of openMarkerDrawer
        test('the cartographer should be notified if the marker has been well deleted',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onDelete('/maps/map-id/markers/marker-id').reply(200, aMapResponse());

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker({markerId: 'marker-id'}))
            })

            result.current.deleteMarkerFromTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenDeletedFromMap'));
        });

        test('the cartographer should be notified when something wrong has happened during the edition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onDelete('/maps/map-id/markers/marker-id').reply(500);

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker({markerId: 'marker-id'}))
            })

            result.current.deleteMarkerFromTheMap();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('the marker drawer should be closed after a deletion',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onDelete('/maps/map-id/markers/marker-id').reply(200, aMapResponse({
                markers: [aMarkerResponse({markerId: 'marker-id'})]
            }));

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            const marker = aMarker({markerId: 'marker-id'});
            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            result.current.deleteMarkerFromTheMap();
            await waitForNextUpdate();

            expect(result.current.isMarkerDrawerOpened()).toEqual(false);
        });

        // todo: refresh
    });


    describe('Add asset to marker', () => {
        // todo: wee should give the marker to addAssetToMaker instead of openMarkerDrawer
        test('the cartographer should be notified when assets has been well added to the marker',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/map-id/markers/marker-id/add-assets').reply(200, aMapResponse({
                markers: [aMarkerResponse({markerId: 'marker-id'})]
            }));

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker({markerId: 'marker-id'}))
            })

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.assetAssociatedToMarker'));
        });

        test('the cartographer should be notified when something wrong has happened during the asset addition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/map-id/markers/marker-id/add-assets').reply(500);

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            act(() => {
                result.current.openMarkerDrawer(aMarker({markerId: 'marker-id'}))
            })

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('the marker drawer should remain opened (read only mode) after an edition',  async () => {
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onPost('/maps/map-id/markers/marker-id/add-assets').reply(200, aMapResponse({
                markers: [aMarkerResponse()]
            }));

            const map = aMap({mapId: 'map-id'})
            const { result, waitForNextUpdate } = renderHook(() => useOpenedMap(map));
            await waitForNextUpdate();

            const marker = aMarker({markerId: 'marker-id'});
            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        // todo: refresh
    });
});
