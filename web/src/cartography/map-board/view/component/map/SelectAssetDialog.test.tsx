import React from 'react';
import {act, fireEvent, render, renderHook, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../application/i18n";
import {SelectAssetDialog, useSelectAsset} from "./SelectAssetDialog";
import {HttpMock} from "../../../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMapGallery, aMapGalleryResponse} from "../../../domain/map-gallery/map-gallery-test";

describe('Select Asset Dialog', () => {
    describe('SelectAssetDialog', () => {
        test('should call the onSubmit callback when the validate button is clicked', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            const onSubmit = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            assetUploadUrl="maps/mapId/marker/markerId/gallery"
                            selectedAssetIds={[]}
                            onSubmit={onSubmit}
                            onClose={jest.fn()}
                        />
                        <ToastContainer/>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Validate'));

            expect(onSubmit).toHaveBeenCalled();
        });

        test('should call the onClose callback when the cancel button is clicked', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            const onClose = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            assetUploadUrl="maps/mapId/marker/markerId/gallery"
                            selectedAssetIds={[]}
                            onSubmit={jest.fn()}
                            onClose={onClose}
                        />
                        <ToastContainer/>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Cancel'));

            expect(onClose).toHaveBeenCalled();
        });
    });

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

        test('should load the map gallery when the dialog id opened',  async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            const {result} = renderHook(
                () => useSelectAsset({selectedAssetIds: []})
            );

            await act(async () => result.current.getMapGallery('mapId'));

            await waitFor(() => expect(result.current.mapGallery).toEqual(aMapGallery()));
        });
    });
});
