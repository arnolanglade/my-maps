import React from 'react';
import {aMap, aMapListResponse, aMapResponse} from "../../../domain/map/map.test";
import {HttpMock} from "../../../../../setupTests";
import {renderHook, act} from "@testing-library/react-hooks";
import {aMarker, aMarkerResponse, aSearchResultMarker} from "../../../domain/map/marker.test";
import {errorNotification, successNotification} from "../../../../../application/notifications";
import {aMarkerCategory, aMarkerCategoryResponse} from "../../../domain/marker-category/marker-category.test";
import {useInteractiveMap} from "./InteractiveMapContext";
import {Map} from "../../../domain/map/map";
import {Router} from "react-router-dom";
import {createMemoryHistory} from "history";
import {Marker} from "../../../domain/map/marker";

const renderMapHook = async (hookProps: {
    map?: Map,
    mapProperties?: Map,
    marker?: Marker,
    searchResult?: Marker,
    maps?: Map[],
    isMapListOpened?: boolean
    isMarkerCategoriesDrawerOpened?: boolean
} = {}) => {
    const history = createMemoryHistory();
    const result = renderHook(
        () => useInteractiveMap(
            hookProps.map,
            hookProps.mapProperties,
            hookProps.marker,
            hookProps.searchResult,
            hookProps.maps || [],
            hookProps.isMapListOpened || false,
            hookProps.isMarkerCategoriesDrawerOpened || false,
        ),
        {wrapper: ({children}) => <Router history={history}>{children}</Router>}
    );
    await result.waitForNextUpdate();

    return {...result, history};
}

describe('useOpenedMap', () => {
    beforeEach(() => {
        HttpMock.onGet('/categories').reply(200, [aMarkerCategoryResponse()]);

        HttpMock.onGet('/maps').reply(200, [
            aMapListResponse({mapId: 'nantes-map-id', name: 'Bons plans Nantes'}),
            aMapListResponse({mapId: 'bordeaux-map-id', name: 'Bons plans Bordeaux'}),
        ]);

        HttpMock.onGet('/maps/mapId').reply(200, aMapResponse());
    });

    describe('Hook initialization', () => {
        test('it loads all available marker categories',  async () => {
            const { result } = await renderMapHook();

            expect(result.current.markerCategories).toEqual([aMarkerCategory()]);
        });
    });

    describe('Map loading', () => {
        test('it loads the map for the map board',  async () => {
            const { result, waitForNextUpdate } = await renderMapHook();

            result.current.getMap('mapId');
            await waitForNextUpdate();

            const map = aMap();
            expect(result.current.map).toEqual(aMap({markerCategories: ['bar']}));
            expect(result.current.selectedMarkerCategories).toEqual(['bar']);
            expect(result.current.defaultMapViewport).toEqual(map.refreshViewport({width: 1024, height: 768}));

        });

        test('it loads the map the map accessible through a link',  async () => {
            HttpMock.onGet('/maps/mapId/through-link').reply(200, aMapResponse({
                markerCategories: ['bar', 'restaurant']
            }));

            const { result, waitForNextUpdate } = await renderMapHook();

            result.current.getMapAccessibleThroughLink('mapId');
            await waitForNextUpdate();

            const map = aMap();
            expect(result.current.map).toEqual(aMap({markerCategories: ['bar', 'restaurant']}));
            expect(result.current.selectedMarkerCategories).toEqual(['bar', 'restaurant']);
            expect(result.current.defaultMapViewport).toEqual(map.refreshViewport({width: 1024, height: 768}));
            expect(result.current.maps).toEqual([]);
        });
    });
    describe('Cartographer\'s maps', () => {
        test('It get all cartographer maps',  async () => {
            HttpMock.onGet('/maps').reply(200, [
                aMapListResponse({mapId: 'nantes-map-id', name: 'Bons plans Nantes'}),
                aMapListResponse({mapId: 'bordeaux-map-id', name: 'Bons plans Bordeaux'}),
            ]);

            const { result, waitForNextUpdate } = await renderMapHook();

            result.current.getCartographerMaps();
            await waitForNextUpdate();

            expect(result.current.maps).toEqual([
                aMap({mapId: 'nantes-map-id', name: 'Bons plans Nantes', markers: [], markerCategories: []}),
                aMap({mapId: 'bordeaux-map-id', name: 'Bons plans Bordeaux', markers: [], markerCategories: []}),
            ]);
        });

        test('The cartographer opens the map list drawer',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.toggleMapListDrawer();
            })

            expect(result.current.isMapListOpened).toEqual(true);
        });

        test('The cartographer closes the map list drawer if the drawer is already opened',  async () => {
            const { result } = await renderMapHook({isMapListOpened: true});

            act(() => {
                result.current.toggleMapListDrawer();
            })

            expect(result.current.isMapListOpened).toEqual(false);
        });

        test('The drawer should be closed when an other drawer is opened',  async () => {
            const { result } = await renderMapHook({
                map: aMap(),
                marker: aMarker(),
                isMarkerCategoriesDrawerOpened: true,
            });

            act(() => {
                result.current.toggleMapListDrawer();
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(false); // todo: separate test
            expect(result.current.isMarkerDrawerOpened()).toEqual(false); // todo: separate test
        });

        test('The cartographer closes the map list drawer',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.closeMapListDrawer();
            })

            expect(result.current.isMapListOpened).toEqual(false);
        });
    });

    describe('Cartographer\'s dialog', () => {
        test('The cartographer creates a new map',  async () => {
            HttpMock.onPost('/maps').reply(200,
                aMapResponse({mapId: 'new-map-id', name: 'New map', markers: [], markerCategories: []})
            );

            const { result, waitForNextUpdate, history } = await renderMapHook();

            result.current.saveMap(aMap({mapId: '', name: 'New map', markers: [], markerCategories: []}))
            await waitForNextUpdate();

            expect(result.current.maps).toEqual([
                aMap({mapId: 'new-map-id', name: 'New map', markers: [], markerCategories: []}),
            ]);
            expect(history.location.pathname).toEqual('/maps/new-map-id');
            expect(result.current.notification).toEqual(successNotification('cartography.mapHaveBeenCreated'));
            expect(result.current.mapProperties).toEqual(undefined);
        });

        test('The cartographer edits the property of an existing map',  async () => {
            HttpMock.onPost('/maps/edit-map').reply(200,
                aMapResponse({mapId: 'bordeaux-map-id', name: 'New map name', markers: [], markerCategories: []})
            );

            const { result, waitForNextUpdate } = await renderMapHook({
                map: aMap({mapId: 'bordeaux-map-id'}),
                maps: [
                    aMap({mapId: 'nantes-map-id', name: 'Bons plans Nantes', markers: [], markerCategories: []}),
                    aMap({mapId: 'bordeaux-map-id', name: 'Bons plans Bordeaux', markers: [], markerCategories: []}),
                ]
            });

            result.current.saveMap(aMap({mapId: 'bordeaux-map-id', name: 'New map name'}))
            await waitForNextUpdate();

            expect(result.current.maps).toEqual([
                aMap({mapId: 'nantes-map-id', name: 'Bons plans Nantes', markers: [], markerCategories: []}),
                aMap({mapId: 'bordeaux-map-id', name: 'New map name', markers: [], markerCategories: []}),
            ]);
            expect(result.current.map).toEqual(aMap({mapId: 'bordeaux-map-id', name: 'New map name', markers: [], markerCategories: []}));
            expect(result.current.notification).toEqual(successNotification('cartography.mapHaveBeenEdited'));
            expect(result.current.mapProperties).toEqual(undefined);
        });

        test('The cartographer opens the map dialog to create a new map',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.openMapCreationDialog()
            })

            expect(result.current.mapProperties).toEqual(Map.create());
        });

        test('The cartographer opens the map dialog to edit the open map\'s properties',  async () => {
            const map = aMap();
            const { result } = await renderMapHook({map});

            act(() => {
                result.current.openMapEditionDialog()
            })

            expect(result.current.mapProperties).toEqual(map);
        });

        test('The cartographer closes the map dialog', async () => {
            const map = aMap();
            const { result } = await renderMapHook({
                map,
                mapProperties: map
            });

            act(() => {
                result.current.closeMapDialog()
            })

            expect(result.current.mapProperties).toEqual(undefined);
        });
    });

    describe('Marker categories filters', () => {
        test('it update the selected marker categories ti filters marker on map',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.toggleSelectedMarkerCategories(['bar'])
            })

            expect(result.current.selectedMarkerCategories).toEqual(['bar']);
        });

        test('it opens the marker categories filter drawer',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.openMarkerCategoryFiltersDrawer()
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(true);
        });

        test('it closes the marker drawer before opening the marker categories filter drawer',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.openMarkerCategoryFiltersDrawer()
            })

            expect(result.current.openedMarker).toEqual(undefined);
            expect(result.current.searchResult).toEqual(undefined);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        test('closing should hide the drawer',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.closeMarkerCategoryFiltersDrawer()
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(false);
        });

        test('The drawer opening button should be displayed on desktop app when a marker is opened',  async () => {
            const { result } = await renderMapHook({marker: aMarker()});

            expect(result.current.isMarkerCategoryFiltersButtonDisplayed(false)).toEqual(true);
        });

        test('The drawer opening button should be displayed on desktop app when a marker is closed',  async () => {
            const { result } = await renderMapHook();

            expect(result.current.isMarkerCategoryFiltersButtonDisplayed(false)).toEqual(true);
        });

        test('The drawer opening button should not be displayed on a mobile device when a marker is opened',  async () => {
            const { result } = await renderMapHook({marker: aMarker()});

            expect(result.current.isMarkerCategoryFiltersButtonDisplayed(true)).toEqual(false);
        });

        test('The drawer opening button should be displayed on a mobile device when a marker is closed',  async () => {
            const { result } = await renderMapHook();

            expect(result.current.isMarkerCategoryFiltersButtonDisplayed(true)).toEqual(true);
        });
    });

    describe('Marker manual addition', () => {
        test('The manual addition should open the marker drawer with te edition mode enabled and add the marker to the map',  async () => {
            const { result } = await renderMapHook({map: aMap()});
            const marker = aMarker({markerId: 'custom-marker-id'});

            act(() => {
                result.current.addMarkerManually(marker)
            })

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
            expect(result.current.map.getMarkerById('custom-marker-id')).toEqual(marker);
        });
    });

    describe('Marker drawer', () => {
        test('The marker information are displayed (read only) when a cartographer opens a markers',  async () => {
            const { result } = await renderMapHook();
            const marker = aMarker({markerId: 'custom-marker-id'});

            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
            expect(result.current.isMarkerDrawerOpened()).toEqual(true);
        });

        test('Other drawers are closed when the drawer is opened',  async () => {
            const { result } = await renderMapHook({isMapListOpened: true});
            const marker = aMarker({markerId: 'custom-marker-id'});

            act(() => {
                result.current.openMarkerCategoryFiltersDrawer()
            })

            act(() => {
                result.current.openMarkerDrawer(marker)
            })

            expect(result.current.isMarkerCategoriesDrawerOpened).toEqual(false); // todo: separate test
            expect(result.current.isMapListOpened).toEqual(false); // todo: separate test

        });

        test('The drawer closing should hide marker information, hide search result and disable edition mode',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.closeMarkerDrawer()
            })

            expect(result.current.openedMarker).toEqual(undefined);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
            expect(result.current.searchResult).toEqual(undefined);
            expect(result.current.isMarkerDrawerOpened()).toEqual(false);
        });
    });

    describe('Search result', () => {
        test('The search result opening should display the search result in the drawer with the edition mode and display the marker on the map',  async () => {
            const { result } = await renderMapHook();
            const marker = aMarker();

            act(() => {
                result.current.openSearchResultDrawer(marker)
            })

            expect(result.current.searchResult).toEqual(marker);
            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
        });

        test('The marker drawer should be closed when the cartographer cancel search result addition',  async () => {
            const { result} = await renderMapHook({
                searchResult: aSearchResultMarker()
            });

            act(() => {
                result.current.cancelMarkerEdition();
            })

            expect(result.current.isMarkerDrawerOpened()).toEqual(false);
            expect(result.current.searchResult).toEqual(undefined);
        });
    });

    describe('Marker saving', () => {
        test('The cartographer should be notified when the marker has been well added',  async () => {
            HttpMock.onPost('/maps/add-markers').reply(200, aMapResponse());

            const { result, waitForNextUpdate} = await renderMapHook();

            result.current.saveMaker(aSearchResultMarker());
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenAddedToMap'));
        });

        test('The cartographer should be notified when something wrong has happened during the addition',  async () => {
            HttpMock.onPost('/maps/add-markers').reply(500);

            const { result, waitForNextUpdate} = await renderMapHook();

            result.current.saveMaker(aSearchResultMarker());
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('The marker drawer should be opened (read only mode) after an addition',  async () => {
            HttpMock.onPost('/maps/add-markers').reply(200, aMapResponse({
                markers: [aMarkerResponse({ markerId: 'markerId'})]
            }));

            const { result, waitForNextUpdate} = await renderMapHook({map: aMap()});

            result.current.saveMaker(aSearchResultMarker());
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(aMarker({ markerId: 'markerId'}));
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        test('The cartographer should be notified when the marker has been well edited',  async () => {
            HttpMock.onPost('/maps/edit-markers').reply(200, aMapResponse());

            const { result, waitForNextUpdate} = await renderMapHook();

            result.current.saveMaker(aMarker());
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenEdited'));
        });

        test('The cartographer should be notified when something wrong has happened during the edition',  async () => {
            HttpMock.onPost('/maps/edit-markers').reply(500);

            const { result, waitForNextUpdate} = await renderMapHook();

            result.current.saveMaker(aMarker());
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('The marker drawer should remain opened (read only mode) after an edition',  async () => {
            HttpMock.onPost('/maps/edit-markers').reply(200, aMapResponse({
                markers: [aMarkerResponse()]
            }));

            const { result, waitForNextUpdate} = await renderMapHook({map: aMap()});

            const marker = aMarker();
            result.current.saveMaker(marker);
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        test('The edition mode is switch off when the cartographer cancel a marker edition',  async () => {
            const { result} = await renderMapHook({map: aMap(), marker: aMarker()});

            act(() => {
                result.current.cancelMarkerEdition();
            })

            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });

        test('The cartographer should enable the marker edition mode',  async () => {
            const { result } = await renderMapHook();

            act(() => {
                result.current.enableMarkerEdition()
            })

            expect(result.current.isMarkerEditionModeEnabled).toEqual(true);
        });

        test('should be draggable when cartographer is editing it (opened marker drawer + edition mode enabled)',  async () => {
            const openedMarker = aMarker({markerId: 'custom-marker-id'});
            const { result } = await renderMapHook({map: aMap(), marker: openedMarker});

            act(() => {
                result.current.enableMarkerEdition();
            })

            expect(result.current.isDraggableMarker(openedMarker)).toEqual(true);
        });

        // todo: test refreshMap
    });

    describe('Marker deletion', () => {
        test('The cartographer should be notified if the marker has been well deleted',  async () => {
            HttpMock.onDelete('/maps/mapId/markers/marker-id').reply(200, aMapResponse());

            const { result, waitForNextUpdate} = await renderMapHook({
                map: aMap({mapId: 'mapId'}),
                marker: aMarker({markerId: 'marker-id'}),
            });

            result.current.deleteMarker();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.markerHasBeenDeletedFromMap'));
        });

        test('The cartographer should be notified when something wrong has happened during the edition',  async () => {
            HttpMock.onDelete('/maps/mapId/markers/marker-id').reply(500);

            const { result, waitForNextUpdate} = await renderMapHook({
                map: aMap(),
                marker: aMarker({markerId: 'marker-id'})
            });

            result.current.deleteMarker();
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('The marker drawer should be closed after a deletion',  async () => {
            HttpMock.onDelete('/maps/mapId/markers/marker-id').reply(200, aMapResponse({
                markers: [aMarkerResponse({markerId: 'marker-id'})]
            }));

            const { result, waitForNextUpdate} = await renderMapHook({
                map: aMap({mapId: 'mapId'}),
                marker: aMarker({markerId: 'marker-id'})
            });

            result.current.deleteMarker();
            await waitForNextUpdate();

            expect(result.current.isMarkerDrawerOpened()).toEqual(false);
        });

        // todo: test refresh
    });

    describe('Add asset to marker', () => {
        test('The cartographer should be notified when assets has been well added to the marker',  async () => {
            HttpMock.onPost('/maps/mapId/markers/marker-id/add-assets').reply(200, aMapResponse({
                markers: [aMarkerResponse({markerId: 'marker-id'})]
            }));

            const { result, waitForNextUpdate} = await renderMapHook({
                map: aMap({mapId: 'mapId'}),
                marker: aMarker({markerId: 'marker-id'})
            });

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(successNotification('cartography.assetAssociatedToMarker'));
        });

        test('The cartographer should be notified when something wrong has happened during the asset addition',  async () => {
            HttpMock.onPost('/maps/mapId/markers/marker-id/add-assets').reply(500);

            const { result, waitForNextUpdate} = await renderMapHook({
                map: aMap(),
                marker: aMarker({markerId: 'marker-id'})
            });

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.notification).toEqual(errorNotification('formSubmissionError'));
        });

        test('The marker drawer should remain opened (read only mode) after an edition',  async () => {
            HttpMock.onPost('/maps/mapId/markers/marker-id/add-assets').reply(200, aMapResponse({
                markers: [aMarkerResponse()]
            }));

            const marker = aMarker({markerId: 'marker-id'});
            const { result, waitForNextUpdate} = await renderMapHook({map: aMap({mapId: 'mapId'}), marker});

            result.current.addAssetToMaker(['assetId']);
            await waitForNextUpdate();

            expect(result.current.openedMarker).toEqual(marker);
            expect(result.current.isMarkerEditionModeEnabled).toEqual(false);
        });
    });
    describe('Map Controls', () => {
        test('The map controls should not be hidden when the marker drawer is opened on a mobile device',  async () => {
            const { result } = await renderMapHook({marker: aMarker()});

            expect(result.current.isMapControlsHidden(true)).toEqual(true);
        });

        test('The map controls should be hidden when the marker drawer is opened on a desktop app',  async () => {
            const { result } = await renderMapHook({marker: aMarker()});

            expect(result.current.isMapControlsHidden(false)).toEqual(false);
        });

        test('The map controls should not be hidden when the marker drawer is closed on a mobile device',  async () => {
            const { result } = await renderMapHook();

            expect(result.current.isMapControlsHidden(true)).toEqual(false);
        });

        test('The map controls should not be hidden when the marker drawer is close on a desktop app',  async () => {
            const { result } = await renderMapHook();

            expect(result.current.isMapControlsHidden(false)).toEqual(false);
        });
    });

    describe('Move Marker', () => {
        test('The cartographer move the search result to another location',  async () => {
            const marker = aSearchResultMarker();
            const { result } = await renderMapHook({searchResult: marker});

            act(() => {
                result.current.moveMarker(marker, 10,12)
            })

            expect(result.current.searchResult).toEqual(aSearchResultMarker({
                latitude: 10,
                longitude: 12,
            }));
        });

        test('The cartographer move a marker to another location',  async () => {
            const marker = aMarker({markerId: 'markerId'});
            const { result } = await renderMapHook({map: aMap(), marker: marker});

            act(() => {
                result.current.moveMarker(marker, 10,12)
            })

            const actualMarker = result.current.map.getMarkerById('markerId');
            expect(actualMarker.latitude()).toEqual(10);
            expect(actualMarker.longitude()).toEqual(12);
        });
    });
});
