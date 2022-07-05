import React from 'react';
import {act, fireEvent, render, renderHook, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../application/i18n";
import {OpenSelectAssetDialogButton, SelectAssetDialog, useSelectAsset} from "./SelectAssetDialog";
import {HttpMock} from "../../../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMarker} from "../../../domain/map/marker.test";
import {aMapGalleryResponse} from "../../../domain/map-gallery/map-gallery-test";

describe('Select Asset Dialog', () => {
    describe('OpenSelectAssetDialogButton', () => {
        test('should open the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            render(
                <IntlProvider>
                    <OpenSelectAssetDialogButton
                        mapId="mapId"
                        marker={aMarker()}
                        hide={false}
                        addAssetToMaker={jest.fn()}
                    />
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Add assets'));

            await waitFor(() => expect(screen.getByText('Add assets to the marker')).toBeInTheDocument());
        });

        test('should close the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            await act(async () => {
                render(
                    <IntlProvider>
                        <OpenSelectAssetDialogButton
                            mapId="mapId"
                            marker={aMarker()}
                            hide={false}
                            addAssetToMaker={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Add assets'));
            await waitFor(() => fireEvent.click(screen.getByText('Cancel')));

            await waitFor(() => expect(screen.queryByText('Add assets to the marker')).not.toBeInTheDocument());
        });
    });

    describe('SelectAssetDialog', () => {
        test('should call the onSubmit and onClose callback when the validate button is clicked', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            const onSubmit = jest.fn();
            const onClose = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            selectedAssetIds={[]}
                            onSubmit={onSubmit}
                            onClose={onClose}
                        />
                        <ToastContainer/>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Validate'));

            expect(onSubmit).toHaveBeenCalled()
            expect(onClose).toHaveBeenCalled()
        });

        test('should display a error message when something goes wrong', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGalleryResponse());

            const onClose = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            selectedAssetIds={[]}
                            onSubmit={jest.fn()}
                            onClose={onClose}
                        />
                        <ToastContainer/>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Cancel'));

            expect(onClose).toHaveBeenCalled()
        });
    });

    describe('useSelectAsset', () => {
        test('should initialize the selected asset ids',  () => {
            const {result} = renderHook(() => useSelectAsset({assetIds: ['id1', 'id3']}));

            expect(result.current.selectedAssetIds).toEqual(['id1', 'id3']);
        });

        test('should add an asset id to the asset selection',  () => {
            const {result} = renderHook(() => useSelectAsset({assetIds: ['id1', 'id3']}));

            act(() => result.current.addAssetIds('id4'));

            expect(result.current.selectedAssetIds).toEqual(['id1', 'id3', 'id4']);
        });

        test('should remove an asset id to the asset selection',  () => {
            const {result} = renderHook(() => useSelectAsset({assetIds: ['id1', 'id3']}));

            act(() => result.current.removeAssetIds('id3'));

            expect(result.current.selectedAssetIds).toEqual(['id1']);
        });
    });
});
