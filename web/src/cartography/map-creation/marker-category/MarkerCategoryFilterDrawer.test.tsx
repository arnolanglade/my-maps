import React from 'react';
import {fireEvent, render, screen, waitFor, within} from '@testing-library/react';
import MarkerCategoryFilterDrawer, {OpenMarkerCategoryFilterDrawerButton} from "./MarkerCategoryFilterDrawer";
import {aMap} from "../map/domain/map.test";
import {InteractiveMapContext} from "../map/InteractiveMap";
import IntlProvider from "../../../application/i18n";
import {Category} from "./domain";

describe('Marker category Drawer', () => {
    describe('Open Drawer Button', () => {
        test('should open the drawer', async () => {
            const openSelectedMarkerCategoriesDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: [],
                        isMarkerCategoriesDrawerOpened: false,
                        openSelectedMarkerCategoriesDrawer: openSelectedMarkerCategoriesDrawer,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
                        <OpenMarkerCategoryFilterDrawerButton />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('open-drawer'));

            expect(openSelectedMarkerCategoriesDrawer).toHaveBeenCalled()
        });
    });

    describe('Drawer', () => {
        test('should not display all marker categories of the map', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: [],
                        isMarkerCategoriesDrawerOpened: true,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
                        <MarkerCategoryFilterDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('bar')).toBeInTheDocument()
            expect(screen.getByTestId('icon-bar')).toBeInTheDocument()
            expect(screen.getByText('restaurant')).toBeInTheDocument()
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: [],
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: ['bar'],
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: ['bar'],
                        isMarkerCategoriesDrawerOpened: true,
                        closeSelectedMarkerCategoriesDrawer: closeSelectedMarkerCategoriesDrawer,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: ['bar'],
                        isMarkerCategoriesDrawerOpened: true,
                        closeSelectedMarkerCategoriesDrawer: closeSelectedMarkerCategoriesDrawer,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },                    }}>
                        <MarkerCategoryFilterDrawer close />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(closeSelectedMarkerCategoriesDrawer).toHaveBeenCalled();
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: ['bar', 'restaurant'],
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            toggleSelection(false);

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith([]);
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
                    <InteractiveMapContext.Provider value={{
                        map: aMap({markerCategories: ['bar', 'restaurant']}),
                        selectedMarkerCategories: [],
                        isMarkerCategoriesDrawerOpened: true,
                        toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
                        getMarkerIconByCategoryCode: (categoryCode) => {
                            return new Category({
                                code: categoryCode,
                                icon: categoryCode,
                                iconColor: '',
                                labelEn: '',
                                labelFr: '',
                            })
                        },
                    }}>
                        <MarkerCategoryFilterDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            toggleSelection(false);
            toggleSelection(true);

            expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith(['bar', 'restaurant']);
        });
    });
});
