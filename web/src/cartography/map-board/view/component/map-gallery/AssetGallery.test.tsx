import React from 'react';
import {render, screen} from '@testing-library/react';
import AssetGallery from "./AssetGallery";
import IntlProvider from "../../../../../application/i18n";
import {aGalleryWithoutAsset, aMapGallery} from "../../../domain/map-gallery/map-gallery.test";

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
