import React from 'react';
import {act, fireEvent, render, renderHook, screen, waitFor} from '@testing-library/react';
import {EditionMarkerDrawer, ReadOnlyMarkerDrawer, useEditionMarkerDrawer} from "./MarkerDrawer";
import IntlProvider from "../../../../../../application/i18n";
import {aMarker} from "../../../../domain/map/marker.test";
import {interactiveMapContextValues} from "../InteractiveMap.test";
import {AuthContext} from "../../../../../../application/auth";
import {InteractiveMapContext} from "../InteractiveMapContext";
import {useSelectAsset} from "../SelectAssetDialog";

describe('Marker drawer', () => {
    describe('Read Only Marker Drawer', () => {
        test('should close the drawer', async () => {
            const closeMarkerDrawer = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        closeMarkerDrawer: closeMarkerDrawer,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            fireEvent.click(screen.getByTestId('close-drawer'))

            expect(closeMarkerDrawer).toHaveBeenCalled();
        });

        test('should hide marker information when the drawer is closed', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({name: 'marker name'}),
                        isMarkerDrawerOpened: () => false,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).not.toBeVisible();
        });

        test('should display marker information when the drawer is opened', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({name: 'marker name'}),
                        isMarkerDrawerOpened: () => true,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).toBeVisible();
        });

        test('should not display marker action', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        isMarkerDrawerOpened: () => true,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
        });
    });

    describe('Edition Marker Drawer', () => {
        test('should display the marker edition form when the edition mode is enabled', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker(),
                            isMarkerDrawerOpened: () => true,
                            isMarkerEditionModeEnabled: true,
                        })}>
                            <EditionMarkerDrawer />
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            });

            await waitFor(() => expect(screen.getByTestId('marker-edition-form')).toBeInTheDocument())
        });

        test('should display the marker details form when the edition mode is disabled', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    })}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-detail')).toBeInTheDocument();
        });

        test('should always display the marker actions to let the cartographers edit the marker', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    })}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-action')).toBeInTheDocument();
        });

        test('should hide the add asset button for the non premium cartographer', async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        isPremiumCartographer: () => false,
                    }}>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues()}>
                            <EditionMarkerDrawer />
                        </InteractiveMapContext.Provider>
                    </AuthContext.Provider>
                </IntlProvider>
            )

            expect(screen.queryByText('Add Asset')).not.toBeInTheDocument();
        });
    });

    describe('useEditionMarkerDrawer', () => {
        test('should open the asset dialog', async () => {
            const { result } = renderHook(() => useEditionMarkerDrawer({addAssetToMaker: jest.fn(), isDialogOpened: false}));

            act(() => result.current.openAssetDialog())

            expect(result.current.isAssetDialogOpened).toEqual(true);
        });

        test('should close the asset dialog', async () => {
            const { result } = renderHook(() => useEditionMarkerDrawer({addAssetToMaker: jest.fn(), isDialogOpened: true}));

            act(() => result.current.closeAssetDialog())

            expect(result.current.isAssetDialogOpened).toEqual(false);
        });

        test('should close the dialog after an asset addition', async () => {
            const addAssetToMaker= jest.fn();

            const { result } = renderHook(
                () => useEditionMarkerDrawer({addAssetToMaker, isDialogOpened: true})
            );

            act(() => result.current.addAssetToMakerGallery(['assetId']))

            expect(result.current.isAssetDialogOpened).toEqual(false);
            expect(addAssetToMaker).toHaveBeenCalledWith(['assetId']);
        });

        test('should compute the asset upload url',  () => {
            const addAssetToMaker= jest.fn();

            const {result} = renderHook(
                () => useEditionMarkerDrawer({addAssetToMaker, isDialogOpened: true})
            );

            expect(result.current.assetUploadUrl('mapId', 'markerId')).toEqual('/api/maps/mapId/marker/markerId/gallery');
        });
    });
});
