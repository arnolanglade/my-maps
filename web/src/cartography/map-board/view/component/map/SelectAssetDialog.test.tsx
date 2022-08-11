import React from 'react';
import {act, renderHook, waitFor} from '@testing-library/react';
import {useSelectAsset} from "./SelectAssetDialog";
import {HttpMock} from "../../../../../setupTests";
import {
    aMapGalleryWithMarkerGallery,
    aMapGalleryWithMarkerGalleryResponse
} from "../../../domain/map-gallery/map-gallery-test";

describe('Select Asset Dialog', () => {
    describe('useSelectAsset', () => {
        test('should initialize the selected asset ids',  () => {
            const {result} = renderHook(
                () => useSelectAsset({selectedAssetIds: ['id1', 'id3']})
            );

            expect(result.current.assetIds).toEqual(['id1', 'id3']);
        });

        test('should add an asset id to the asset selection',  () => {
            const {result} = renderHook(
                () => useSelectAsset({selectedAssetIds: ['id1', 'id3']})
            );

            act(() => result.current.addAssetIds('id4'));

            expect(result.current.assetIds).toEqual(['id1', 'id3', 'id4']);
        });

        test('should remove an asset id to the asset selection',  () => {
            const {result} = renderHook(
                () => useSelectAsset({selectedAssetIds: ['id1', 'id3']})
            );

            act(() => result.current.removeAssetIds('id3'));

            expect(result.current.assetIds).toEqual(['id1']);
        });

        test('should load the map gallery to let the cartographer associate assets to the marker',  async () => {
            HttpMock.onGet('/maps/mapId/markers/markerId/gallery').reply(200, aMapGalleryWithMarkerGalleryResponse());

            const {result} = renderHook(
                () => useSelectAsset({selectedAssetIds: []})
            );

            await act(async () => result.current.openMapGalleryToAssociateAssetsToMarker('mapId', 'markerId'));

            await waitFor(() => expect(result.current.mapGallery).toEqual(aMapGalleryWithMarkerGallery()));
            await waitFor(() => expect(result.current.assetIds).toEqual(['b10cbfc6-2d4d-4de9-af74-832dc77db8e5']));
        });
    });
});
