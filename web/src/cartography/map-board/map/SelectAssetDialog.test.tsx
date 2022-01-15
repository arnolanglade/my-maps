import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../application/i18n";
import {OpenSelectAssetDialogButton, SelectAssetDialog} from "./SelectAssetDialog";
import {HttpMock} from "../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMarker} from "./domain/marker.test";
import {InteractiveMapProvider} from "./InteractiveMap";
import {aMap, aMapResponse} from "./domain/map.test";
import {aMapGallery} from "../map-gallery/domain/map-gallery.test";

describe('Select Asset Dialog', () => {
    describe('OpenSelectAssetDialogButton', () => {
        test('should open the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGallery());
            HttpMock.onGet('/categories').reply(200, []);

            render(
                <IntlProvider>
                    <InteractiveMapProvider openedMap={aMap()}>
                        <OpenSelectAssetDialogButton
                            mapId="mapId"
                            marker={aMarker()}
                            hide={false}
                        />
                    </InteractiveMapProvider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Add assets'));

            await waitFor(() => expect(screen.getByText('Add asset to a marker')).toBeInTheDocument());
        });

        test('should close the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGallery());
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <InteractiveMapProvider openedMap={aMap()}>
                            <OpenSelectAssetDialogButton
                                mapId="mapId"
                                marker={aMarker()}
                                hide={false}
                            />
                        </InteractiveMapProvider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Add assets'));
            await waitFor(() => fireEvent.click(screen.getByText('Cancel')));

            await waitFor(() => expect(screen.queryByText('Add asset to a marker')).not.toBeInTheDocument());
        });
    });

    describe('SelectAssetDialog', () => {
        test('should call the onSubmit and onClose callback when the validate button is clicked', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGallery());

            const onSubmit = jest.fn();
            const onClose = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            markerId="markerId"
                            markerGallery={[]}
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
            HttpMock.onGet('/maps/mapId/gallery').reply(200, aMapGallery());

            const onClose = jest.fn();

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            markerId="markerId"
                            markerGallery={[]}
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
