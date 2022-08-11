import React from 'react';
import {act, renderHook, waitFor} from '@testing-library/react';
import {HttpMock} from "../../../../setupTests";
import {useMapGallery} from "./MapGallery";
import {aMapGallery, aMapGalleryResponse} from "../../domain/map-gallery/map-gallery-test";
import {Router} from "react-router-dom";
import {createMemoryHistory} from "history";

const renderPageHook = (mapId: string, isAssetsDialogOpened: boolean = false) => {
    const history = createMemoryHistory();
    const result = renderHook(
        () => useMapGallery(mapId, isAssetsDialogOpened),
        {wrapper: ({children}) => <Router location={history.location} navigator={history}>{children}</Router>}
    );

    return {...result, history}
}

describe('Map gallery page', () => {
    test('should get the map gallery', async () => {
        HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

        const {result} = renderPageHook('mapId');

        result.current.openMapGalleryToAssociateAssetsToMarker();

        await waitFor(() => expect(result.current.mapGallery).toEqual(aMapGallery()));
    });

    test('should open the asset addition dialog', async () => {
        const {result} = renderPageHook('mapId');

        act(() => result.current.openAddAssetsDialog());

        expect(result.current.isAssetsDialogOpened).toEqual(true);
    });

    test('should get the map gallery when the asset addition dialog is closed', async () => {
        HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

        const {result } = renderPageHook('mapId', true);

        result.current.closeAddAssetsDialog();

        await waitFor(() => expect(result.current.mapGallery).toEqual(aMapGallery()));
        expect(result.current.isAssetsDialogOpened).toEqual(false);
    });

    test('should get the asset dropzone config', async () => {
        const {result} = renderPageHook('mapId');

        expect(result.current.apiUrl).toEqual('/api/maps/mapId/gallery');
    });

    test('should redirect the cartographer to map board', async () => {
        const {result, history} = renderPageHook('mapId');

        result.current.goBackToMapBoard();

        expect(history.location.pathname).toEqual('/maps/mapId');
    });
});
