import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../../application/i18n";
import {aMarker} from "../../../../domain/map/marker.test";
import {aMap} from "../../../../domain/map/map.test";
import {MarkerActions, MarkerDetailProperties, MarkerVisibility} from "./MarkerDetail";

describe('Marker detail components', () => {
    describe('MarkerActions', () => {
        test('should call onEnableEditionForm callback when the cartographer click edit button', async () => {
            const onEnableEditionForm = jest.fn()
            render(
                <IntlProvider>
                    <MarkerActions
                        isPremiumCartographer={false}
                        onAssetDialogOpen={jest.fn()}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={onEnableEditionForm}
                    />
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Edit'));

            expect(onEnableEditionForm).toHaveBeenCalled();
        });

        test('should call onDeleteMarker callback when the cartographer click delete button', async () => {
            const onDeleteMarker = jest.fn()
            render(
                <IntlProvider>
                    <MarkerActions
                        isPremiumCartographer={false}
                        onAssetDialogOpen={jest.fn()}
                        onDeleteMarker={onDeleteMarker}
                        onEnableEditionForm={jest.fn()}
                    />
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Delete'));

            expect(onDeleteMarker).toHaveBeenCalled();
        });

        test('should display add asset button button when onAddAssetToMaker is true', async () => {
            render(
                <IntlProvider>
                    <MarkerActions
                        isPremiumCartographer={true}
                        onAssetDialogOpen={jest.fn()}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={jest.fn()}
                    />
                </IntlProvider>
            );

            expect(screen.getByText('Add assets')).toBeInTheDocument();
        });

        test('should hide add asset button button when isPremiumCartographer is false', async () => {
            render(
                <IntlProvider>
                    <MarkerActions
                        isPremiumCartographer={false}
                        onAssetDialogOpen={jest.fn()}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={jest.fn()}
                    />
                </IntlProvider>
            );

            expect(screen.queryByText('Add assets')).not.toBeInTheDocument();
        });
    });

    describe('MarkerVisibility', () => {
        test('should hide the marker visibility if the map is not accessible through link', async () => {
            render(
                <IntlProvider>
                    <MarkerVisibility
                        map={aMap({accessibleThroughLink: false})}
                        marker={aMarker()}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-visibility')).not.toBeInTheDocument();
        });

        test('should display marker visibility if the map is accessible through link', async () => {
            render(
                <IntlProvider>
                    <MarkerVisibility
                        map={aMap({accessibleThroughLink: true})}
                        marker={aMarker()}
                    />
                </IntlProvider>
            );

            expect(screen.getByTestId('marker-visibility')).toBeInTheDocument();
        });

        test('should display the visibility of a hidden marker', async () => {
            render(
                <IntlProvider>
                    <MarkerVisibility
                        map={aMap({accessibleThroughLink: true})}
                        marker={aMarker({hideOnMapAccessibleThroughLink: true})}
                    />
                </IntlProvider>
            );

            expect(screen.getByText('Hidden on map accessible through link')).toBeInTheDocument();
        });

        test('should display the visibility of a public marker', async () => {
            render(
                <IntlProvider>
                    <MarkerVisibility
                        map={aMap({accessibleThroughLink: true})}
                        marker={aMarker({hideOnMapAccessibleThroughLink: false})}
                    />
                </IntlProvider>
            );

            expect(screen.getByText('Displayed on map accessible through link')).toBeInTheDocument();
        });
    });

    describe('MarkerDetailProperties', () => {
        test('should hide the categories if the marker does have any marker categories', async () => {
            render(
                <IntlProvider>
                    <MarkerDetailProperties
                        marker={aMarker({categories: []})}
                        markerCategories={[]}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-category')).not.toBeInTheDocument();
        });

        test('should hide the address if the marker does have any address', async () => {
            render(
                <IntlProvider>
                    <MarkerDetailProperties
                        marker={aMarker({address: ''})}
                        markerCategories={[]}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-address')).not.toBeInTheDocument();
        });

        test('should hide the description if the marker does have any description', async () => {
            render(
                <IntlProvider>
                    <MarkerDetailProperties
                        marker={aMarker({description: ''})}
                        markerCategories={[]}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-description')).not.toBeInTheDocument();
        });

        test('should hide the link if the marker does have any link', async () => {
            render(
                <IntlProvider>
                    <MarkerDetailProperties
                        marker={aMarker({link: ''})}
                        markerCategories={[]}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-link')).not.toBeInTheDocument();
        });
    });
});

