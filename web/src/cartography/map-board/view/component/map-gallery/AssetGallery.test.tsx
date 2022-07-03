import React from 'react';
import {act, render, renderHook, screen} from '@testing-library/react';
import AssetGallery, {useAssetGallery} from "./AssetGallery";
import IntlProvider from "../../../../../application/i18n";
import {aGalleryWithoutAsset} from "../../../domain/map-gallery/map-gallery.test";

describe('Assets gallery', () => {
    test('should display a message when there is no assets', () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.assetsGalleryEmpty": "Your gallery is empty",
            }}>
                <AssetGallery mapGallery={aGalleryWithoutAsset()} enableImageSelection={false} />
            </IntlProvider>
        );

        expect(screen.getByText('Your gallery is empty')).toBeInTheDocument();
    });
});

describe('Assets gallery', () => {
    test('should open the asset lightbox at the specific index', () => {
        const { result } = renderHook(() => useAssetGallery());

        act(() => result.current.openAssetLightbox(10));

        expect(result.current.isAssetLightboxOpened).toEqual(true);
        expect(result.current.assetIndex).toEqual(10);
    });

    test('should close the asset lightbox and reset the asset index', () => {
        const { result } = renderHook(() => useAssetGallery(
            {defaultAssetIndex: 10, defaultIsAssetLightboxOpened: true}
        ));

        act(() => result.current.closeAssetLightbox());

        expect(result.current.isAssetLightboxOpened).toEqual(false);
        expect(result.current.assetIndex).toEqual(0);
    });

    test('should get the next asset index', () => {
        const { result } = renderHook(() => useAssetGallery(
            {defaultAssetIndex: 10}
        ));

        act(() => result.current.moveNextAssetIndex());

        expect(result.current.assetIndex).toEqual(11);
    });

    test('should get the previous asset index', () => {
        const { result } = renderHook(() => useAssetGallery(
            {defaultAssetIndex: 10}
        ));

        act(() => result.current.movePreviousAssetIndex());

        expect(result.current.assetIndex).toEqual(9);
    });
});
