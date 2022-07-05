import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../application/i18n";
import {OpenSelectAssetDialogButton, SelectAssetDialog} from "./SelectAssetDialog";
import {HttpMock} from "../../../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMarker} from "../../../domain/map/marker.test";
import {aMap} from "../../../domain/map/map.test";
import {aMapGallery, aMapGalleryResponse} from "../../../domain/map-gallery/map-gallery-test";
import {InteractiveMapProvider} from "./InteractiveMapContext";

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
});
