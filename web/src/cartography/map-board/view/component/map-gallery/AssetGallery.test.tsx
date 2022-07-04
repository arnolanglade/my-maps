import React from 'react';
import {act, render, renderHook, screen} from '@testing-library/react';
import AssetGallery, {useAssetGallery} from "./AssetGallery";
import {anEmptyAssetCollection} from "../../../domain/map-gallery/map-gallery.test";

describe('Assets gallery', () => {
    describe('AssetGallery', () => {
        test('should display a message when the gallery is empty if a message is provided', () => {
            render(
                <AssetGallery
                    assetCollection={anEmptyAssetCollection()}
                    emptyGalleryMessage="Your gallery is empty"
                />
            );

            expect(screen.getByText('Your gallery is empty')).toBeInTheDocument();
        });
    });

    describe('useAssetGallery hook', () => {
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
});
