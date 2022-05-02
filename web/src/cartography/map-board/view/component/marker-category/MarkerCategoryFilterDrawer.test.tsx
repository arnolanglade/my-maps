import React from 'react';
import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import MarkerCategoryFilterDrawer, {OpenMarkerCategoryFilterDrawerButton} from "./MarkerCategoryFilterDrawer";
import {aMap} from "../../../domain/map/map.test";
import {InteractiveMapContext} from "../map/InteractiveMap";
import IntlProvider from "../../../../../application/i18n";
import {MarkerCategory} from "../../../domain/marker-category/marker-category";
import userEvent from "@testing-library/user-event";
import {interactiveMapContextValues} from "../map/InteractiveMap.test";
import {aMarker} from "../../../domain/map/marker.test";
import {aMarkerCategory} from "../../../domain/marker-category/marker-category.test";

describe('Marker category Drawer', () => {
    describe('Open Drawer Button', () => {
        test('should open the drawer', async () => {
            const openSelectedMarkerCategoriesDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        isMarkerCategoriesDrawerOpened: false,
                        openSelectedMarkerCategoriesDrawer: openSelectedMarkerCategoriesDrawer,
                    })}>
                        <OpenMarkerCategoryFilterDrawerButton />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('open-drawer'));

            expect(openSelectedMarkerCategoriesDrawer).toHaveBeenCalled()
        });
    });

    describe('Drawer', () => {
        test('should display all marker categories of the map', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('bar-label')).toBeInTheDocument()
            expect(screen.getByTestId('icon-bar')).toBeInTheDocument()
            expect(screen.getByText('restaurant-label')).toBeInTheDocument()
            expect(screen.getByTestId('icon-restaurant')).toBeInTheDocument()
        });

        test('should switch a marker to yes', async () => {
            const switchToYes = (markerCategory: string) => {
                const checkbox = within(screen.getByTestId(`switch-${markerCategory}`)).getByRole('checkbox');
                fireEvent.click(checkbox);
                fireEvent.change(checkbox, {target: {checked: true}});
            }

            const toggleSelectedMarkerCategories = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        selectedMarkerCategories: [],
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            switchToYes('bar');

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith(['bar']);
        });

        test('should switch a marker to no', async () => {
            const switchToNo = (markerCategory: string) => {
                const checkbox = within(screen.getByTestId(`switch-${markerCategory}`)).getByRole('checkbox');
                fireEvent.click(checkbox);
                fireEvent.change(checkbox, {target: {checked: false}});
            }

            const toggleSelectedMarkerCategories = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        selectedMarkerCategories: ['bar'],
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            switchToNo('bar');

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith([]);
        });

        test('should close the drawer', async () => {
            const closeSelectedMarkerCategoriesDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        isMarkerCategoriesDrawerOpened: true,
                        closeSelectedMarkerCategoriesDrawer: closeSelectedMarkerCategoriesDrawer,
                        selectedMarkerCategories: ['bar'],
                        markerCategories: [],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('close-drawer'));

            expect(closeSelectedMarkerCategoriesDrawer).toHaveBeenCalled();
        });

        test('should close the drawer when the props close is true', async () => {
            const closeSelectedMarkerCategoriesDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        isMarkerCategoriesDrawerOpened: true,
                        closeSelectedMarkerCategoriesDrawer: closeSelectedMarkerCategoriesDrawer,
                    })}>
                        <MarkerCategoryFilterDrawer close />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(closeSelectedMarkerCategoriesDrawer).toHaveBeenCalled();
        });

        test('should unselect all marker categories', async () => {
            const toggleSelection = (status) => {
                const checkbox = within(screen.getByTestId('toggle-marker-categories-selection')).getByRole('checkbox');
                fireEvent.click(checkbox);
                fireEvent.change(checkbox, {target: {checked: status}});
            }

            const toggleSelectedMarkerCategories = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        selectedMarkerCategories: ['bar', 'restaurant'],
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            toggleSelection(false);

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith([]);
        });

        test('should select all marker categories', async () => {
            const toggleSelection = (status) => {
                const checkbox = within(screen.getByTestId('toggle-marker-categories-selection')).getByRole('checkbox');
                fireEvent.click(checkbox);
                fireEvent.change(checkbox, {target: {checked: status}});
            }

            const toggleSelectedMarkerCategories = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        selectedMarkerCategories: ['bar'],
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );
            toggleSelection(false); // Unselect them before

            toggleSelection(true);

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith(['bar', 'restaurant']);
        });

        test('should display all marker categories of the current map', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('bar-label')).toBeInTheDocument();
            expect(screen.getByText('restaurant-label')).toBeInTheDocument();
        });

        test('should display marker categories filtered by the query given by a cartographer', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        isMarkerCategoriesDrawerOpened: true,
                        markerCategories: [
                            aMarkerCategory({code: 'bar', icon: 'bar', labelEn: 'bar-label'}),
                            aMarkerCategory({code: 'restaurant', icon: 'restaurant', labelEn: 'restaurant-label'}),
                        ],
                    })}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            userEvent.type(screen.getByTestId('filter-marker-category'), 'bar');

            await waitFor(() => expect(screen.queryByText('restaurant-label')).not.toBeInTheDocument());
            expect(screen.queryByText('bar-label')).toBeInTheDocument();
        });
    });
});
