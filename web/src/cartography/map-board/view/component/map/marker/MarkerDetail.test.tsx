import React from 'react';
import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../../application/i18n";
import {aMarker} from "../../../../domain/map/marker.test";
import {InteractiveMapContext} from "../InteractiveMap";
import {aMap} from "../../../../domain/map/map.test";
import {interactiveMapContextValues} from "../InteractiveMap.test";
import {MarkerDetail} from "./MarkerDetail";

describe('MarkerDetail component', () => {
    test('should display the name of the marker', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.getByText('Marker name')).toBeInTheDocument();
    });

    test('should hide the categories if the marker does have any marker categories', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker({categories: []})}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-category')).not.toBeInTheDocument();
    });

    test('should hide the address if the marker does have any address', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker({address: ''})}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-address')).not.toBeInTheDocument();
    });

    test('should hide the description if the marker does have any description', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker({description: ''})}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-description')).not.toBeInTheDocument();
    });

    test('should hide the link if the marker does have any link', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker({link: ''})}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-link')).not.toBeInTheDocument();
    });

    test('should hide the marker visibility if the map is not accessible through link', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-visibility')).not.toBeInTheDocument();
    });

    test('should display marker visibility if the map is accessible through link', async () => {
        render(
            <IntlProvider>
                <InteractiveMapContext.Provider value={interactiveMapContextValues({
                    map: aMap({accessibleThroughLink: true}),
                })}>
                    <MarkerDetail
                        marker={aMarker()}
                        markerCategories={[]}
                        isPremiumActionsDisplayed={false}
                        isMarkerActionsDisplayed={false}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={jest.fn()}
                    />
                </InteractiveMapContext.Provider>
            </IntlProvider>
        );

        expect(screen.getByTestId('marker-visibility')).toBeInTheDocument();
    });

    test('should display the visibility of  a hidden marker', async () => {
        render(
            <IntlProvider>
                <InteractiveMapContext.Provider value={interactiveMapContextValues({
                    map: aMap({accessibleThroughLink: true}),
                })}>
                    <MarkerDetail
                        marker={aMarker({hideOnMapAccessibleThroughLink: true})}
                        markerCategories={[]}
                        isPremiumActionsDisplayed={false}
                        isMarkerActionsDisplayed={false}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={jest.fn()}
                    />
                </InteractiveMapContext.Provider>
            </IntlProvider>
        );

        expect(screen.getByText('Hidden on map accessible through link')).toBeInTheDocument();
    });

    test('should display the visibility of a public marker', async () => {
        render(
            <IntlProvider>
                <InteractiveMapContext.Provider value={interactiveMapContextValues({
                    map: aMap({accessibleThroughLink: true}),
                })}>
                    <MarkerDetail
                        marker={aMarker({hideOnMapAccessibleThroughLink: false})}
                        markerCategories={[]}
                        isPremiumActionsDisplayed={false}
                        isMarkerActionsDisplayed={false}
                        onDeleteMarker={jest.fn()}
                        onEnableEditionForm={jest.fn()}
                    />
                </InteractiveMapContext.Provider>
            </IntlProvider>
        );

        expect(screen.getByText('Displayed on map accessible through link')).toBeInTheDocument();
    });

    test('should hide the marker actions', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
    });

    test('should display the marker actions', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={true}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByTestId('marker-action')).toBeInTheDocument();
    });

    test('should enable the edition mode', async () => {
        const onEnableEditionForm = jest.fn()
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={true}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={onEnableEditionForm}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByText('Edit'));

        expect(onEnableEditionForm).toHaveBeenCalled();
    });

    test('should delete the marker', async () => {
        const onDeleteMarker = jest.fn()
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isPremiumActionsDisplayed={false}
                    isMarkerActionsDisplayed={true}
                    onDeleteMarker={onDeleteMarker}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('delete-action'));

        expect(onDeleteMarker).toHaveBeenCalled();
    });

    test('should display premium actions', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isMarkerActionsDisplayed={true}
                    isPremiumActionsDisplayed={true}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.getByText('Add assets')).toBeInTheDocument();
    });

    test('should hide premium actions', async () => {
        render(
            <IntlProvider>
                <MarkerDetail
                    marker={aMarker()}
                    markerCategories={[]}
                    isMarkerActionsDisplayed={true}
                    isPremiumActionsDisplayed={false}
                    onDeleteMarker={jest.fn()}
                    onEnableEditionForm={jest.fn()}
                />
            </IntlProvider>
        );

        expect(screen.queryByText('Add assets')).not.toBeInTheDocument();
    });
});

