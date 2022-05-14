import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {EditionMarkerDrawer, MarkerEditionForm, ReadOnlyMarkerDrawer} from "./MarkerDrawer";
import IntlProvider from "../../../../../../application/i18n";
import {aMarker, aSearchResultMarker} from "../../../../domain/map/marker.test";
import {InteractiveMapContext} from "../InteractiveMap";
import {interactiveMapContextValues} from "../InteractiveMap.test";
import {AuthContext} from "../../../../../../application/auth";

describe('Marker drawer', () => {
    describe('Marker Edition Form', () => {
        test('should display the edit button when the marker is already added on the map', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <MarkerEditionForm
                            marker={aMarker()}
                            markerCategories={[]}
                            onCancelMarkerEdition={jest.fn()}
                            onSaveMarker={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            await waitFor(() => expect(screen.getByText('Validate')).toBeInTheDocument())
            expect(screen.getByTestId('edit-icon')).toBeInTheDocument()
        });

        test('should display the add button when the marker is already added on the map', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <MarkerEditionForm
                            marker={aSearchResultMarker()}
                            markerCategories={[]}
                            onCancelMarkerEdition={jest.fn()}
                            onSaveMarker={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            await waitFor(() => expect(screen.getByText('Add')).toBeInTheDocument())
            expect(screen.getByTestId('add-icon')).toBeInTheDocument()
        });

        test('should call the onCancelEdition callback when the cancel button is clicked', async () => {
            const onCancelButton = jest.fn();
            act(() => {
                render(
                    <IntlProvider>
                        <MarkerEditionForm
                            marker={aMarker()}
                            markerCategories={[]}
                            onCancelMarkerEdition={onCancelButton}
                            onSaveMarker={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Cancel'));

            await waitFor(() => expect(onCancelButton).toHaveBeenCalled())
        });

        test('should call the onSaveMarker callback when the edit/add button is clicked', async () => {
            const onSaveMarker = jest.fn()
            const marker = aMarker();
            act(() => {
                render(
                    <IntlProvider>
                        <MarkerEditionForm
                            marker={marker}
                            markerCategories={[]}
                            onCancelMarkerEdition={jest.fn()}
                            onSaveMarker={onSaveMarker}
                        />
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByText('Validate'));

            await waitFor(() => expect(onSaveMarker).toHaveBeenCalledWith(marker))
        });
    })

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

        test('should close the drawer when the props close is true', async () => {
            const closeMarkerDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                        closeMarkerDrawer: closeMarkerDrawer,
                    })}>
                        <EditionMarkerDrawer close />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(closeMarkerDrawer).toHaveBeenCalled();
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
});
