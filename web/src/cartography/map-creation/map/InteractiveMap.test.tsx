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

beforeEach(() => {
    HttpMock.reset();
});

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
    });

    describe('Interactive Map Context', () => {
        const MemoryMap = ({name, executeMapAction}: {executeMapAction: (name: string, executeMapAction: InteractiveMapContext) => void}) => {
            const context = useContext(InteractiveMapContext);

            return <button data-testid={name} onClick={() => {executeMapAction(context)}} />
        }

        test('should open the marker drawer', async () => {
            HttpMock.onGet('/maps/mapId').reply(200, {markers:[]});

            await act(async () => {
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
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));

            await waitFor(() => expect(screen.getByTestId('marker-detail')).toBeVisible());
        });

        test('should close an opened marker drawer', async () => {
            HttpMock.onGet('/maps/mapId').reply(200, {markers:[]});

            await act(async () => {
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
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));
            fireEvent.click(screen.getByTestId('close-button'));

            await waitFor(() => expect(screen.queryByTestId('marker-detail')).not.toBeInTheDocument());
        });

        test('should edit marker properties', async () => {
            HttpMock.onPost().reply(200, {markers:[]});
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onGet('/maps/mapId').reply(200, {markers:[]});

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider>
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openMarkerDrawer(aMarker({
                                                markerId: 'markerId',
                                                name: 'marker map',
                                            }))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                        <ToastContainer
                            position="bottom-right"
                            pauseOnFocusLoss
                        />
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));
            fireEvent.click(screen.getByTestId('enable-edition-mode-action'));
            fireEvent.click(screen.getByTestId('update-action'));

            await waitFor(() => expect(screen.getByText('The marker has been edited.')).toBeInTheDocument());
            expect(screen.getByTestId('marker-detail')).toBeVisible();
        });

        test('should delete a marker from the map', async () => {
            HttpMock.onDelete().reply(200, {markers:[]});
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onGet('/maps/mapId').reply(200, {markers:[]});

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider>
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openMarkerDrawer(aMarker({
                                                markerId: 'markerId',
                                                name: 'marker map',
                                            }))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                        <ToastContainer
                            position="bottom-right"
                            pauseOnFocusLoss
                        />
                    </IntlProvider>
                )
            })

            fireEvent.click(await screen.findByTestId('open-button'));
            fireEvent.click(screen.getByTestId('delete-action'));

            await waitFor(() => expect(screen.getByText('The marker has been deleted.')).toBeInTheDocument());
        });

        test('should add a marker on the map', async () => {
            HttpMock.onPost('/maps/add-markers').reply(200, {
                mapId: 'mapId',
                owner: 'arn0',
                name: 'map name',
                description: 'description',
                cartographersAllowedToEditMap: ['billy'],
                accessibleThroughLink: false,
                tag: 'city',
                markers: [
                    {
                        markerId: 'markerId',
                        mapboxId: 'id',
                        icon: 'bar',
                        latitude: 47.206724,
                        longitude: -1.554783,
                        name: 'name',
                        address: 'address',
                        description: 'marker description',
                        link: 'marker link',
                        color: '#FFF',
                        categories: [
                            {
                                code: 'bar',
                                icon: 'bar',
                            },
                        ],
                        hideOnMapAccessibleThroughLink: false,
                        addedAt: '2021-11-06 10:29:02.112856+00',
                    },
                ]
            });
            HttpMock.onGet('/categories').reply(200, []);
            HttpMock.onGet('/maps/mapId').reply(200, {markers:[]});

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider>
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openSearchResultDrawer(aMarker({
                                                markerId: '',
                                                name: 'marker map',
                                            }))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                        <ToastContainer
                            position="bottom-right"
                            pauseOnFocusLoss
                        />
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));
            fireEvent.click(screen.getByTestId('add-action'));

            await waitFor(() => expect(screen.getByText('The marker has been added.')).toBeInTheDocument());
            expect(screen.getByTestId('marker-detail')).toBeVisible();
        });
    });
});
