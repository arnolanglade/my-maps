import React from 'react';
import {fireEvent, render, screen, within} from '@testing-library/react';
import MarkerCategoryFilterDrawer from "./MarkerCategoryFilterDrawer";
import {Category} from "./domain";

describe('Marker category filter Drawer', () => {
    test('should not display all marker categories of the map', async () => {
        render(
            <MarkerCategoryFilterDrawer
                isDrawerOpened={true}
                markerCategories={[
                    new Category({code: 'bar', icon: 'beer'}),
                    new Category({code: 'restaurant', icon: 'restaurant'})
                ]}
                onDrawerClose={jest.fn()}
            />
        );

        expect(screen.getByText('bar')).toBeInTheDocument()
        expect(screen.getByTestId('icon-beer')).toBeInTheDocument()
        expect(screen.getByText('restaurant')).toBeInTheDocument()
        expect(screen.getByTestId('icon-restaurant')).toBeInTheDocument()
    });

    test('should get all checked marker categories code', async () => {
        const switchToYes = (markerCategory: string) => {
            const checkbox = within(screen.getByTestId(`switch-${markerCategory}`)).getByRole('checkbox');
            fireEvent.click(checkbox);
            fireEvent.change(checkbox, {target: {checked: true}});
        }

        let selectMarkerCategories = null;
        render(
            <MarkerCategoryFilterDrawer
                isDrawerOpened={true}
                markerCategories={[
                    new Category({code: 'bar', icon: 'beer'}),
                    new Category({code: 'restaurant', icon: 'restaurant'})
                ]}
                onDrawerClose={jest.fn()}
                onChange={(markerCategories) => {
                    selectMarkerCategories = markerCategories;
                }}
            />
        );

        switchToYes('bar');
        switchToYes('restaurant');

        expect(selectMarkerCategories).toEqual(['bar', 'restaurant']);
    });
});
