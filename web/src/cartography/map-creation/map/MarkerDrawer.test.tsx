import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {EditionMarkerDrawer, MarkerDetail, MarkerEditionForm, ReadOnlyMarkerDrawer} from "./MarkerDrawer";
import IntlProvider from "../../../application/i18n";
import {ToastContainer} from "react-toastify";
import {aMarker} from "./domain/marker.test";
import {InteractiveMapContext, InteractiveMapProvider} from "./InteractiveMap";
import {AuthContext} from "../../../application/auth";
import {aMap} from "./domain/map.test";

describe('Marker drawer', () => {
    describe('Marker details', () => {
        test('should display the name of the marker', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker()}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('Marker name')).toBeInTheDocument();
        });

        test('should hide the categories if the marker does have any marker categories', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({categories: []})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-categories')).not.toBeInTheDocument();
        });

        test('should hide the description if the marker does have any address', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({address: ''})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-address')).not.toBeInTheDocument();
        });

        test('should hide the description if the marker does have any description', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({description: ''})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-description')).not.toBeInTheDocument();
        });

        test('should hide the description if the marker does have any link', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({link: ''})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-link')).not.toBeInTheDocument();
        });

        test('should hide the marker action', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({link: ''})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
        });

        test('should display the marker action', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{openedMarker: aMarker({link: ''})}}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-action')).toBeInTheDocument();
        });

        test('should enable the edition mode', async () => {
            const enableMarkerEdition = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker(),
                        enableMarkerEdition: enableMarkerEdition
                    }}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('update-action'));

            expect(enableMarkerEdition).toHaveBeenCalled();
        });

        test('should delete the marker', async () => {
            const deleteMarkerFromSelectedMap = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker(),
                        deleteMarkerFromSelectedMap: deleteMarkerFromSelectedMap
                    }}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('delete-action'));

            expect(deleteMarkerFromSelectedMap).toHaveBeenCalled();
        });
    });

    describe('Marker Edition Form', () => {
        test('should display the update button if the marker is already added on the map', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker({markerId: 'markerId'}),
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            await waitFor(() => {
                expect(screen.queryByTestId('update-action')).toBeInTheDocument();
            })
        });

        test('should edit the marker properties', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarkerOnSelectedMap = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker({markerId: 'markerId'}),
                            editMarkerOnSelectedMap: editMarkerOnSelectedMap
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('update-action'));

            await waitFor(() => {
                expect(editMarkerOnSelectedMap).toHaveBeenCalled();
            })
        });

        test('should display the update add if the marker is not added on the map', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker({markerId: ''}),
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            await waitFor(() => {
                expect(screen.queryByTestId('add-action')).toBeInTheDocument();
            })
        });

        test('should add the marker on the map', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const addMarkerOnSelectedMap = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker({markerId: ''}),
                            addMarkerOnSelectedMap: addMarkerOnSelectedMap
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('add-action'));

            await waitFor(() => {
                expect(addMarkerOnSelectedMap).toHaveBeenCalled();
            })
        });

        test('should edit the name of the marker', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarker = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker(),
                            editMarker: editMarker,
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            });

            fireEvent.change(
                screen.getByTestId('marker-name'),
                {target: {value: 'marker name'}}
            )

            await waitFor(() => {
                expect(editMarker).toHaveBeenCalledWith('name', 'marker name');
            })
        });

        test('should edit the address of the marker', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarker = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker(),
                            editMarker: editMarker,
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.change(
                screen.getByTestId('marker-address'),
                {target: {value: 'marker address'}}
            )

            await waitFor(() => {
                expect(editMarker).toHaveBeenCalledWith('address', 'marker address');
            })
        });

        test.skip('should edit the description of the marker', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarker = jest.fn()
            act(() => {

                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker(),
                            editMarker: editMarker,
                        }}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.change(
                screen.getByTestId('marker-description'),
                {target: {value: 'marker description'}}
            )

            await waitFor(() => {
                expect(editMarker).toHaveBeenCalledWith('description', 'marker description');
            })
        });

        test.skip('should edit the link of the marker', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarker = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker(),
                            editMarker: editMarker,
                        }}>
                            <MarkerEditionForm />
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            })


            fireEvent.change(
                screen.getByTestId('marker-link'),
                {target: {value: 'marker link'}}
            )

            await waitFor(() => {
                expect(editMarker).toHaveBeenCalledWith('link', 'marker link');
            })
        });

        test.skip('should edit hideOnMapAccessibleThroughLink of the marker', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            const editMarker = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker(),
                            editMarker: editMarker,
                        }}>
                            <MarkerEditionForm />
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            })


            fireEvent.change(
                screen.getByTestId('marker-hideOnMapAccessibleThroughLink'),
                {target: {value: false}}
            )

            await waitFor(() => {
                expect(editMarker).toHaveBeenCalledWith('hideOnMapAccessibleThroughLink', false);
            })
        });
    })

    describe('Read Only Marker Drawer', () => {
        test('should close the drawer', async () => {
            const closeMarkerDrawer = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker(),
                        closeMarkerDrawer: closeMarkerDrawer,
                        isMarkerDrawerOpened: () => true,
                    }}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            fireEvent.click(screen.getByTestId('close-drawer'))

            expect(closeMarkerDrawer).toHaveBeenCalled();
        });

        test('should hide marker information when the drawer is closed', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker({name: 'marker name'}),
                        closeMarkerDrawer: jest.fn(),
                        isMarkerDrawerOpened: () => false,
                    }}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).not.toBeVisible();
        });

        test('should display marker information when the drawer is opened', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker({name: 'marker name'}),
                        closeMarkerDrawer: jest.fn(),
                        isMarkerDrawerOpened: () => true,
                    }}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).toBeVisible();
        });

        test('should not display marker action', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker({name: 'marker name'}),
                        closeMarkerDrawer: jest.fn(),
                        isMarkerDrawerOpened: () => true,
                    }}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
        });
    });

    describe('Edition Marker Drawer', () => {
        test('should display the marker edition form when the edition mode is enabled', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={{
                            openedMarker: aMarker({name: 'marker name'}),
                            closeMarkerDrawer: jest.fn(),
                            isMarkerDrawerOpened: () => true,
                            isMarkerEditionModeEnabled: true,
                        }}>
                            <EditionMarkerDrawer />
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            });

            await waitFor(() => {
                expect(screen.getByTestId('marker-edition-form')).toBeInTheDocument();
            })
        });

        test.skip('should display the marker details form when the edition mode is disabled', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker({name: 'marker name'}),
                        closeMarkerDrawer: jest.fn(),
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    }}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-detail')).toBeInTheDocument();
        });

        test('should display marker action when the marker details are deisplay', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={{
                        openedMarker: aMarker({name: 'marker name'}),
                        closeMarkerDrawer: jest.fn(),
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    }}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-action')).toBeInTheDocument();
        });
    });
});
// describe('Marker drawer', () => {
//     describe('Marker details', () => {
//         test('should display marker detail if edition mode is disabled', async () => {
//             render(
//                 <IntlProvider>
//                     <MarkerDrawer
//                         marker={aMarker({
//                             name: 'Marker name',
//                             address: 'Marker address',
//                             description: 'Marker description',
//                             categories: [
//                                 {code: 'bar', icon: ''},
//                                 {code: 'museum', icon: ''}
//                             ],
//                             link: 'http://url.com',
//                         })}
//                         isMarkerEditionModeEnabled={false}
//                         onAddMarkerToMap={jest.fn()}
//                         onSwitchMarkerEditionMode={jest.fn()}
//                         onDeleteMarkerFromMap={jest.fn()}
//                         onEditMarkerOnMap={jest.fn()}
//                         onMarkerUpdate={jest.fn()}
//                     />
//                 </IntlProvider>
//             );
//
//             expect(screen.getByText('Marker name')).toBeInTheDocument();
//             expect(screen.getByText('Marker description')).toBeInTheDocument();
//             expect(screen.getByText('Marker address')).toBeInTheDocument();
//             expect(screen.getByText('bar')).toBeInTheDocument();
//             expect(screen.getByText('museum')).toBeInTheDocument();
//             expect(screen.getByText('http://url.com')).toBeInTheDocument();
//
//             expect(screen.getByTestId('delete-action')).toBeInTheDocument();
//             expect(screen.getByTestId('update-action')).toBeInTheDocument();
//         });
//
//         test('should hide marker actions', async () => {
//             render(
//                 <IntlProvider>
//                     <MarkerDetail
//                         marker={aMarker({
//                             addedToMap: false,
//                         })}
//                         isMarkerActionsDisplayed={false}
//                     />
//                 </IntlProvider>
//             );
//
//             expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument()
//         });
//
//         test('should copy the marker description when cartographer click on it', async () => {
//             render(
//                 <IntlProvider>
//                     <MarkerDetail
//                         marker={aMarker({
//                             address: 'Marker address',
//                         })}
//                         isMarkerActionsDisplayed={false}
//                     />
//                     <ToastContainer
//                         position="bottom-right"
//                         pauseOnFocusLoss
//                     />
//                 </IntlProvider>
//             );
//
//             fireEvent.click(screen.getByText('Marker address'));
//
//             await waitFor(() => {
//                 expect(screen.queryByText('Copied')).toBeInTheDocument()
//             })
//         });
//     });
//
//     describe('Marker edition form', () => {
//         test('should displays the marker form if marker edition mode is enabled', async () => {
//             HttpMock.onGet('/categories').reply(200, []);
//
//             await act(async () => {
//                 render(
//                     <IntlProvider>
//                         <MarkerDrawer
//                             marker={aMarker()}
//                             isMarkerEditionModeEnabled={true}
//                             onSwitchMarkerEditionMode={jest.fn()}
//                             onAddMarkerToMap={jest.fn()}
//                             onDeleteMarkerFromMap={jest.fn()}
//                             onEditMarkerOnMap={jest.fn()}
//                             onMarkerUpdate={jest.fn()}
//                         />
//                     </IntlProvider>
//                 );
//             });
//
//             expect(screen.getByTestId('marker-edition-form')).toBeInTheDocument();
//         });
//
//         test('should display the add button if the marker is not added to the map', async () => {
//             HttpMock.onGet('/categories').reply(200, []);
//
//             await act(async () => {
//                 render(
//                     <IntlProvider>
//                         <MarkerDrawer
//                             marker={aMarker({
//                                 addedToMap: false,
//                             })}
//                             isMarkerEditionModeEnabled={true}
//                             onSwitchMarkerEditionMode={jest.fn()}
//                             onAddMarkerToMap={jest.fn()}
//                             onDeleteMarkerFromMap={jest.fn()}
//                             onEditMarkerOnMap={jest.fn()}
//                             onMarkerUpdate={jest.fn()}
//                         />
//                     </IntlProvider>
//                 );
//             });
//
//             expect(screen.getByTestId('add-action')).toBeInTheDocument();
//         });
//
//         test('should display the update button if the marker is added to the map', async () => {
//             HttpMock.onGet('/categories').reply(200, []);
//
//             await act(async () => {
//                 render(
//                     <IntlProvider>
//                         <MarkerDrawer
//                             marker={aMarker({
//                                 addedToMap: true,
//                             })}
//                             isMarkerEditionModeEnabled={true}
//                             onSwitchMarkerEditionMode={jest.fn()}
//                             onAddMarkerToMap={jest.fn()}
//                             onDeleteMarkerFromMap={jest.fn()}
//                             onEditMarkerOnMap={jest.fn()}
//                             onMarkerUpdate={jest.fn()}
//                         />
//                     </IntlProvider>
//                 );
//             });
//
//             expect(screen.getByTestId('update-action')).toBeInTheDocument();
//         });
//     });
// });
