import React, {useContext} from 'react';
import {fireEvent, render, waitFor, screen, act} from '@testing-library/react';
import {ToastContainer} from "react-toastify";
import {Map} from "./domain/map";
import IntlProvider from "../../../application/i18n";
import {InteractiveMap, InteractiveMapContext, InteractiveMapProvider, MapGL, MapWithMarker} from "./InteractiveMap";
import {aMarker} from "./domain/marker.test";
import {aMap} from "./domain/map.test";
import {EditionMarkerDrawer} from "./MarkerDrawer";
import {MemoryRouter, Route} from "react-router-dom";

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

    describe('Interactive Map Context', () => {
        const MemoryMap = ({name, executeMapAction}: {executeMapAction: (name: string, executeMapAction: InteractiveMapContext) => void}) => {
            const context = useContext(InteractiveMapContext);

            return <button data-testid={name} onClick={() => {executeMapAction(context)}} />
        }

        test('should open the marker drawer', async () => {
            HttpMock.onGet('/maps/mapId').reply(200, {});

            render(
                <IntlProvider>
                    <MemoryRouter initialEntries={["/maps/mapId"]}>
                        <Route exact path="/maps/:mapId">
                            <InteractiveMapProvider>
                                <EditionMarkerDrawer/>
                                <MemoryMap
                                    name="open-button"
                                    executeMapAction={(context) => {
                                        context.openMarkerDrawer(aMarker({name: 'marker map'}))
                                    }}
                                />
                            </InteractiveMapProvider>
                        </Route>
                    </MemoryRouter>
                </IntlProvider>
            );

            await waitFor(() => {
                fireEvent.click(screen.getByTestId('open-button'));

                expect(screen.getByText('marker map')).toBeVisible();
            })
        });

        test('should close the marker drawer when it is opened', async () => {
            HttpMock.onGet('/maps/mapId').reply(200, {});

            render(
                <IntlProvider>
                    <MemoryRouter initialEntries={["/maps/mapId"]}>
                        <Route exact path="/maps/:mapId">
                            <InteractiveMapProvider>
                                <EditionMarkerDrawer/>
                                <MemoryMap
                                    name="open-button"
                                    executeMapAction={(context) => {
                                        context.openMarkerDrawer(aMarker({name: 'marker map'}))
                                    }}
                                />
                                <MemoryMap
                                    name="close-button"
                                    executeMapAction={(context) => {
                                        context.closeMarkerDrawer()
                                    }}
                                />
                            </InteractiveMapProvider>
                        </Route>
                    </MemoryRouter>
                </IntlProvider>
            );

            await waitFor(() => {
                fireEvent.click(screen.getByTestId('open-button'));
                fireEvent.click(screen.getByTestId('close-button'));

                expect(screen.queryByText('marker map')).not.toBeInTheDocument();
            })
        });
    });
});
