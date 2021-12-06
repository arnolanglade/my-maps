import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import MarkerCategoryFilterDrawer, {OpenMarkerCategoryFilterDrawerButton} from "./MarkerCategoryFilterDrawer";
import {aMap} from "../map/domain/map.test";
import {InteractiveMapContext} from "../map/InteractiveMap";
import IntlProvider from "../../../application/i18n";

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
                        openSelectedMarkerCategoriesDrawer: openSelectedMarkerCategoriesDrawer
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
                    }}>
                        <MarkerCategoryFilterDrawer
                            isDrawerOpened={true}
                            onDrawerClose={jest.fn()}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('bar')).toBeInTheDocument()
            // expect(screen.getByTestId('icon-beer')).toBeInTheDocument()
            expect(screen.getByText('restaurant')).toBeInTheDocument()
            // expect(screen.getByTestId('icon-restaurant')).toBeInTheDocument()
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
                    }}>
                        <MarkerCategoryFilterDrawer close />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(closeSelectedMarkerCategoriesDrawer).toHaveBeenCalled();
        });
    });
});
