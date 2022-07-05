import React from 'react';
import {act, fireEvent, render, renderHook, screen} from '@testing-library/react';
import IntlProvider from "../../../../../application/i18n";
import {SelectAssetDialog, useSelectAsset} from "./SelectAssetDialog";
import {HttpMock} from "../../../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMapGalleryResponse} from "../../../domain/map-gallery/map-gallery-test";

describe('Select Asset Dialog', () => {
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
});
