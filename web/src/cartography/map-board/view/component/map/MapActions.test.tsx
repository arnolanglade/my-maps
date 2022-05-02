import React from 'react';
import {fireEvent, render, waitFor, screen, act} from '@testing-library/react';
import {MapActions} from "./MapActions";
import IntlProvider from "../../../../../application/i18n";

describe('Map Action', () => {
    test('should hide the gallery button for non premium cartographer', async () => {
        render(
            <IntlProvider>
                <MapActions
                    isMobileDevice={true}
                    isPremiumCartographer={false}
                    onCreateMapActionClick={jest.fn()}
                    onEditActionClick={jest.fn()}
                    onOpenGalleryActionClick={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('map-gallery')).not.toBeInTheDocument();
    });

    test('should display the gallery button for premium cartographer', async () => {
        render(
            <IntlProvider>
                <MapActions
                    isMobileDevice={true}
                    isPremiumCartographer={true}
                    onCreateMapActionClick={jest.fn()}
                    onEditActionClick={jest.fn()}
                    onOpenGalleryActionClick={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('map-gallery')).toBeInTheDocument();
    });

    test('should call create map callback', async () => {
        const onCreateMapActionClick = jest.fn();

        render(
            <IntlProvider>
                <MapActions
                    isMobileDevice={true}
                    isPremiumCartographer={true}
                    onCreateMapActionClick={onCreateMapActionClick}
                    onEditActionClick={jest.fn()}
                    onOpenGalleryActionClick={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.queryByTestId('create-map'));

        expect(onCreateMapActionClick).toHaveBeenCalled();
    });

    test('should call create map callback', async () => {
        const onEditActionClick = jest.fn();

        render(
            <IntlProvider>
                <MapActions
                    isMobileDevice={true}
                    isPremiumCartographer={true}
                    onCreateMapActionClick={jest.fn()}
                    onEditActionClick={onEditActionClick}
                    onOpenGalleryActionClick={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.queryByTestId('edit-map'));

        expect(onEditActionClick).toHaveBeenCalled();
    });

    test('should call create map callback', async () => {
        const onOpenGalleryActionClick = jest.fn();

        render(
            <IntlProvider>
                <MapActions
                    isMobileDevice={true}
                    isPremiumCartographer={true}
                    onCreateMapActionClick={jest.fn()}
                    onEditActionClick={jest.fn()}
                    onOpenGalleryActionClick={onOpenGalleryActionClick}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.queryByTestId('map-gallery'));

        expect(onOpenGalleryActionClick).toHaveBeenCalled();
    });
});
