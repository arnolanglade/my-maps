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

    test('should get all checked marker categories code', async () => {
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
                toggleSelectedMarkerCategories: toggleSelectedMarkerCategories,
            }}>
                <MarkerCategoryFilterDrawer
                    isDrawerOpened={true}
                    onDrawerClose={jest.fn()}
                />
            </InteractiveMapContext.Provider>
        );

        switchToYes('bar');
        // switchToYes('restaurant');

        expect(toggleSelectedMarkerCategories).toHaveBeenCalledWith(['bar']);
    });
});
