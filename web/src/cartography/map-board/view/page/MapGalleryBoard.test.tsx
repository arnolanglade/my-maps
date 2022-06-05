import React from 'react';
import {act} from '@testing-library/react';
import {HttpMock} from "../../../../setupTests";
import {renderHook} from "@testing-library/react-hooks";
import {useMapGalleryBoard} from "./MapGalleryBoard";
import {aMapGallery, aMapGalleryResponse} from "../../domain/map-gallery/map-gallery.test";

describe('Map gallery page', () => {
    test('should get the map gallery', async () => {
        HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

        const {result, waitForNextUpdate} = renderHook(() => useMapGalleryBoard('mapId'));

        result.current.getMapGallery();
        await waitForNextUpdate();

        expect(result.current.mapGallery).toEqual(aMapGallery());
    });

    test('should open the asset addition dialog', async () => {
        const {result} = renderHook(() => useMapGalleryBoard('mapId'));

        act(() => result.current.openAddAssetsDialog());

        expect(result.current.isAssetsDialogOpened).toEqual(true);
    });

    test('should get the map gallery when the asset addition dialog is closed', async () => {
        HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

        const {result, waitForNextUpdate} = renderHook(() => useMapGalleryBoard('mapId', true));

        result.current.closeAddAssetsDialog();
        await waitForNextUpdate();

        expect(result.current.mapGallery).toEqual(aMapGallery());
        expect(result.current.isAssetsDialogOpened).toEqual(false);
    });
});
