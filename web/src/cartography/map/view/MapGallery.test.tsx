import React from 'react';
import {render, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import {MediaGallery} from "./MapGallery";

describe('Image gallery', () => {
    test('it displays a message when there is no media', () => {
        render(
            <IntlProvider locale='en' messages={{
                "cartography.mediaGalleryEmpty": "Your gallery is empty",
            }}>
                <MediaGallery media={[]} />
            </IntlProvider>
        );

        screen.getByText('Your gallery is empty');
    });
});
