import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import MarkerCategoryFilterDrawer from "./MarkerCategoryFilterDrawer";
import {aMap} from "../map/domain/map.test";
import {InteractiveMapContext} from "../map/InteractiveMap";

describe('Marker category filter Drawer', () => {
    test('should not display all marker categories of the map', async () => {
        render(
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
            <InteractiveMapContext.Provider value={{
                map: aMap({markerCategories: ['bar', 'restaurant']}),
                selectedMarkerCategories: [],
                isMarkerCategoriesDrawerOpened: true,
                toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
            }}>
                <MarkerCategoryFilterDrawer
                    isDrawerOpened={true}
                    onDrawerClose={jest.fn()}
                />
            </InteractiveMapContext.Provider>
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
            <InteractiveMapContext.Provider value={{
                map: aMap({markerCategories: ['bar', 'restaurant']}),
                selectedMarkerCategories: ['bar'],
                isMarkerCategoriesDrawerOpened: true,
                toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
            }}>
                <MarkerCategoryFilterDrawer
                    isDrawerOpened={true}
                    onDrawerClose={jest.fn()}
                />
            </InteractiveMapContext.Provider>
        );

        switchToNo('bar');

        expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith([]);
    });

    test('should close the drawer', async () => {
        const closeSelectedMarkerCategoriesDrawer = jest.fn();
        render(
            <InteractiveMapContext.Provider value={{
                map: aMap({markerCategories: ['bar', 'restaurant']}),
                selectedMarkerCategories: ['bar'],
                isMarkerCategoriesDrawerOpened: true,
                closeSelectedMarkerCategoriesDrawer: closeSelectedMarkerCategoriesDrawer,
            }}>
                <MarkerCategoryFilterDrawer
                    isDrawerOpened={true}
                    onDrawerClose={jest.fn()}
                />
            </InteractiveMapContext.Provider>
        );

        fireEvent.click(screen.getByTestId('close-drawer'));

        expect(closeSelectedMarkerCategoriesDrawer).toHaveBeenCalled();
    });
});
