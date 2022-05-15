import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import IntlProvider from "../../../../../application/i18n";
import {InteractiveMap} from "./InteractiveMap";
import {HttpMock} from "../../../../../setupTests";
import {Map} from "../../../domain/map/map";
import {InteractiveMapContext} from "./InteractiveMapContext";

export const interactiveMapContextValues = (values = {}) => ({
    ...{
        map: Map.create(),
        markerCategories: [],
        selectedMarkerCategories: [],
        isMarkerCategoriesDrawerOpened: false,
        openedMarker: undefined,
        searchResult: undefined,
        defaultMapViewport: {width: 1, height: 1},
        isMarkerEditionModeEnabled: false,
        toggleSelectedMarkerCategories: jest.fn(),
        openSelectedMarkerCategoriesDrawer: jest.fn(),
        closeSelectedMarkerCategoriesDrawer: jest.fn(),
        addMarkerManually: jest.fn(),
        openMarkerDrawer: jest.fn(),
        isDraggableMarker: jest.fn(),
        closeMarkerDrawer: jest.fn(),
        openSearchResultDrawer: jest.fn(),
        getMarkerCategoryByCode: jest.fn(),
        enableMarkerEdition: jest.fn(),
        moveMarker: jest.fn(),
        isMarkerDrawerOpened: jest.fn(),
        deleteMarkerFromTheMap: jest.fn(),
        editMarker: jest.fn(),
        addAssetToMaker: jest.fn(),
    },
    ...values,
});

describe('Interactive Map', () => {
    test('should open the context menu on the right click ', async () => {
        HttpMock.onGet('/categories').reply(200, []);

        render(
            <IntlProvider>
                <InteractiveMapContext.Provider value={interactiveMapContextValues()}>
                    <InteractiveMap/>
                </InteractiveMapContext.Provider>
            </IntlProvider>
        );

        fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));

        expect(screen.getByText('Add this marker on the map')).toBeVisible();
    });

    test('should hide the context menu when I click on the map', async () => {
        HttpMock.onGet('/categories').reply(200, []);

        const addMarkerManually = jest.fn();
        render(
            <IntlProvider>
                <InteractiveMapContext.Provider
                    value={interactiveMapContextValues({addMarkerManually: addMarkerManually})}>
                    <InteractiveMap/>
                </InteractiveMapContext.Provider>
            </IntlProvider>
        );

        fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));
        fireEvent.click(screen.getByTestId('interactive-map-container'));

        expect(screen.getByText('Add this marker on the map')).not.toBeVisible();
    });
});