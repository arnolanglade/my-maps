import React from 'react';
import {render, screen} from '@testing-library/react';
import MediaGallery from "./MediaGallery";
import IntlProvider from "../../../application/i18n";

describe('Media gallery', () => {
    test('it displays a message when there is no media', () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mediaGalleryEmpty": "Your gallery is empty",
            }}>
                <MediaGallery mapGallery={[]} />
            </IntlProvider>
        );

        screen.getByText('Your gallery is empty');
    });
});
