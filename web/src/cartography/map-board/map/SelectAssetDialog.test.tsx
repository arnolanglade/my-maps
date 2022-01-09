import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../application/i18n";
import {OpenSelectAssetDialogButton, SelectAssetDialog} from "./SelectAssetDialog";
import {HttpMock} from "../../../setupTests";
import {ToastContainer} from "react-toastify";
import {aMarker} from "./domain/marker.test";

describe('Select Asset Dialog', () => {
    describe('OpenSelectAssetDialogButton', () => {
        test('should open the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, {
                name: 'map name',
                assets: []
            });

            render(
                <IntlProvider>
                    <OpenSelectAssetDialogButton
                        mapId="mapId"
                        marker={aMarker()}
                        hide={false}
                    />
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Add assets'));

            await waitFor(() => expect(screen.getByText('Add asset to a marker')).toBeInTheDocument());
        });

        test('should close the modal', async () => {
            HttpMock.onGet('/maps/mapId/gallery').reply(200, {
                name: 'map name',
                assets: []
            });

            await act(async () => {
                render(
                    <IntlProvider>
                        <OpenSelectAssetDialogButton
                            mapId="mapId"
                            marker={aMarker()}
                            hide={false}
                        />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Add assets'));
            await waitFor(() => fireEvent.click(screen.getByText('Cancel')));

            await waitFor(() => expect(screen.queryByText('Add asset to a marker')).not.toBeInTheDocument());
        });
    });

    describe('SelectAssetDialog', () => {
        test('should display a success message when the assets are associated to a marker', async () => {
            HttpMock.onPost('/maps/mapId/markers/markerId/add-assets').reply(200);

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            markerId="markerId"
                            markerGallery={[]}
                            onClose={jest.fn()}
                        />
                        <ToastContainer />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Validate'));

            await waitFor(() => expect(screen.getByText('The asset(s) have/has been associated to the marker')).toBeInTheDocument());
        });

        test('should display a error message when something goes wrong', async () => {
            HttpMock.onPost('/maps/mapId/markers/markerId/add-assets').reply(500);

            await act(async () => {
                render(
                    <IntlProvider>
                        <SelectAssetDialog
                            mapId="mapId"
                            markerId="markerId"
                            markerGallery={[]}
                            onClose={jest.fn()}
                        />
                        <ToastContainer />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Validate'));

            await waitFor(() => expect(screen.getByText('An error occurred, please try again.')).toBeInTheDocument());
        });
    });
});
