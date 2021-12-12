import React, {useContext} from 'react';
import {fireEvent, render, waitFor, screen, act, within} from '@testing-library/react';
import {ToastContainer} from "react-toastify";
import IntlProvider from "../../../application/i18n";
import {InteractiveMap, InteractiveMapContext, InteractiveMapProvider, MapWithMarker} from "./InteractiveMap";
import {aMarker} from "./domain/marker.test";
import {aMap} from "./domain/map.test";
import {EditionMarkerDrawer} from "./MarkerDrawer";
import {MemoryRouter, Route} from "react-router-dom";
import MarkerCategoryFilterDrawer, {
    OpenMarkerCategoryFilterDrawerButton
} from "../marker-category/MarkerCategoryFilterDrawer";
import {HttpMock} from "../../../setupTests";
import {Map} from "./domain/map";

beforeEach(() => {
    HttpMock.reset();
});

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
        getMarkerIcon: jest.fn(),
        getMarkerCategoryByCode: jest.fn(),
        enableMarkerEdition: jest.fn(),
        disableMarkerEdition: jest.fn(),
        moveMarker: jest.fn(),
        isMarkerDrawerOpened: jest.fn(),
        addMarkerToTheMap: jest.fn(),
        editMarkerOnTheMap: jest.fn(),
        deleteMarkerFromTheMap: jest.fn(),
        editMarker: jest.fn(),
    },
    ...values  ,
});

describe('Interactive Map', () => {
    describe('Interactive Map', () => {
        test('should open the context menu on the right click ', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues()}>
                        <InteractiveMap />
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
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({addMarkerManually: addMarkerManually})}>
                        <InteractiveMap />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.contextMenu(screen.getByTestId('interactive-map-container'));
            fireEvent.click(screen.getByTestId('interactive-map-container'));

            expect(screen.getByText('Add this marker on the map')).not.toBeVisible();
        });
    });

    describe('Interactive Map Context - Marker Category drawer', () => {
        test('should open the marker category drawer', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
                                    <MarkerCategoryFilterDrawer/>
                                    <OpenMarkerCategoryFilterDrawerButton />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-drawer'));

            expect(screen.getByText('Marker categories')).toBeVisible();
        });

        test('should open the marker category drawer', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
                                    <MarkerCategoryFilterDrawer/>
                                    <OpenMarkerCategoryFilterDrawerButton />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-drawer'));
            fireEvent.click(screen.getByTestId('close-drawer'));

            await waitFor(() => expect(screen.queryByText('Marker categories')).not.toBeVisible());
        });

        test('should display the marker categories filter', async () => {
            HttpMock.onGet('/categories').reply(200, [
                {
                    code: 'bar',
                    icon: 'bar-icon',
                    iconColor: '#FFF',
                    labelEn: 'bar',
                    labelFr: 'bar',
                },
            ]);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider
                                    mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId, markerCategories: ['bar']})))}
                                >
                                    <MarkerCategoryFilterDrawer/>
                                    <OpenMarkerCategoryFilterDrawerButton />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-drawer'));
            expect(screen.getByText('bar')).toBeInTheDocument()
        });
    });

    describe('Interactive Map Context - Marker drawer', () => {
        const MemoryMap = ({name, executeMapAction}: {executeMapAction: (name: string, executeMapAction: InteractiveMapContext) => void}) => {
            const context = useContext(InteractiveMapContext);

            return <button data-testid={name} onClick={() => {executeMapAction(context)}} />
        }

        test('should open the marker drawer', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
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

        test('should display the marker icon on marker detail title', async () => {
            HttpMock.onGet('/categories').reply(200, [
                {code: 'bar', icon: 'bar', iconColor: '#FFF'}
            ]);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider
                                    mapProvider={(mapId: string) => {
                                        return new Promise((resolve) => resolve(aMap({mapId})))
                                    }}
                                >
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openMarkerDrawer(aMarker({name: 'marker map', categories: ['bar']}))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));

            await waitFor(() => expect(within(screen.getByTestId('marker-title')).getByTestId('icon-bar')).toBeVisible());
        });

        test('should display the marker icon on marker detail the list of marker categories', async () => {
            HttpMock.onGet('/categories').reply(200, [
                {code: 'bar', icon: 'bar', iconColor: '#FFF'}
            ]);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider
                                    mapProvider={(mapId: string) => {
                                        return new Promise((resolve) => resolve(aMap({mapId})))
                                    }}
                                >
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openMarkerDrawer(aMarker({name: 'marker map', categories: ['bar']}))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));

            await waitFor(() => expect(within(screen.getByTestId('marker-categories')).getByTestId('icon-bar')).toBeVisible());
        });

        test('should display the marker icon on product edit form', async () => {
            HttpMock.onGet('/categories').reply(200, [
                {code: 'bar', icon: 'bar', iconColor: '#FFF'}
            ]);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider
                                    mapProvider={(mapId: string) => {
                                        return new Promise((resolve) => resolve(aMap({mapId})))
                                    }}
                                >
                                    <EditionMarkerDrawer/>
                                    <MemoryMap
                                        name="open-button"
                                        executeMapAction={(context) => {
                                            context.openMarkerDrawer(aMarker({name: 'marker map', categories: ['bar']}))
                                        }}
                                    />
                                </InteractiveMapProvider>
                            </Route>
                        </MemoryRouter>
                    </IntlProvider>
                )
            })

            fireEvent.click(screen.getByTestId('open-button'));
            fireEvent.click(screen.getByTestId('enable-edition-mode-action'));

            await waitFor(() => expect(within(screen.getByTestId('marker-title')).getByTestId('icon-bar')).toBeVisible());
        });

        test('should close an opened marker drawer', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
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
            HttpMock.onPost().reply(200, {markers:[], markerCategories: [],});
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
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
            HttpMock.onDelete().reply(200, {markers:[], markerCategories: [],});
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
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
                markerCategories:  [
                    'bar'
                ],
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
                            'bar'
                        ],
                        hideOnMapAccessibleThroughLink: false,
                        addedAt: '2021-11-06 10:29:02.112856+00',
                    },
                ]
            });
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MemoryRouter initialEntries={["/maps/mapId"]}>
                            <Route exact path="/maps/:mapId">
                                <InteractiveMapProvider mapProvider={(mapId: string) => new Promise((resolve) => resolve(aMap({mapId})))}>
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
