import React from 'react';
import {fireEvent, render, waitFor, screen, act} from '@testing-library/react';
import {ToastContainer} from "react-toastify";
import MapDialog from "./MapDialog";
import {Map} from "./domain/map";
import IntlProvider from "../../../application/i18n";
import {InteractiveMap, InteractiveMapContext, MapGL, MapWithMarker} from "./InteractiveMap";
import {aMarker} from "./domain/marker.test";
import {aMap} from "./domain/map.test";

describe('Interactive Map', () => {
    describe('Map With Marker', () => {
        test('should close the marker drawer when a map is opened', async () => {
            const closeMarkerDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap(),
                        closeMarkerDrawer: closeMarkerDrawer
                    }}>
                        <MapWithMarker />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(closeMarkerDrawer).toHaveBeenCalled();
        });
    });

    describe('Interactive Map', () => {
        test('should open the context menu on the right click ', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap(),
                        closeMarkerDrawer: jest.fn()
                    }}>
                        <InteractiveMap>
                            <button>click</button>
                        </InteractiveMap>
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));

            expect(screen.getByText('Add this marker on the map')).toBeVisible();
        });

        test.skip('should add a marker manually and close the context menu', async () => {
            const addMarkerManually = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap(),
                        closeMarkerDrawer: jest.fn(),
                        addMarkerManually: addMarkerManually,
                    }}>
                        <InteractiveMap />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));
            fireEvent.click(screen.getByText('Add this marker on the map'));

            await waitFor(() => {
                expect(addMarkerManually).toHaveBeenCalled();
                expect(screen.getByText('Add this marker on the map')).not.toBeVisible();
            })
        });

        test('should hide the context menu when I click on the map', async () => {
            const addMarkerManually = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        map: aMap(),
                        closeMarkerDrawer: jest.fn(),
                        addMarkerManually: addMarkerManually,
                    }}>
                        <InteractiveMap />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));
            fireEvent.click(screen.getByTestId('interactive-map-container'));
            expect(screen.getByText('Add this marker on the map')).not.toBeVisible();
        });
    });
});
