import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import {EditionMarkerDrawer, MarkerDetail, MarkerEditionForm, ReadOnlyMarkerDrawer} from "./MarkerDrawer";
import IntlProvider from "../../../application/i18n";
import {aMarker} from "./domain/marker.test";
import {InteractiveMapContext} from "./InteractiveMap";
import {aMap} from "./domain/map.test";
import {MarkerCategory} from "../marker-category/domain/marker-category";
import {HttpMock} from "../../../setupTests";
import {interactiveMapContextValues} from "./InteractiveMap.test";
import {AuthContext} from "../../../application/auth";

beforeEach(() => {
    HttpMock.reset();
});

describe('Marker drawer', () => {
    describe('Marker details', () => {
        test('should display the name of the marker', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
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
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({categories: []}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-category')).not.toBeInTheDocument();
        });

        test('should hide the address if the marker does have any address', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({address: ''}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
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
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({description: ''}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-description')).not.toBeInTheDocument();
        });

        test('should hide the link if the marker does have any link', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({link: ''}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-link')).not.toBeInTheDocument();
        });

        test('should hide the marker visibility if the map is not accessible through link', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({accessibleThroughLink: false}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-visibility')).not.toBeInTheDocument();
        });

        test('should display marker visibility if the map is accessible through link', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({accessibleThroughLink: true}),
                        openedMarker: aMarker({accessibleThroughLink: true}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByTestId('marker-visibility')).toBeInTheDocument();
        });

        test('should display the visibility of  a hidden marker', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({accessibleThroughLink: true}),
                        openedMarker: aMarker({hideOnMapAccessibleThroughLink: true}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('Hidden on map accessible through link')).toBeInTheDocument();
        });

        test('should display the visibility of a public marker', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        map: aMap({accessibleThroughLink: true}),
                        openedMarker: aMarker({hideOnMapAccessibleThroughLink: false}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('Displayed on map accessible through link')).toBeInTheDocument();
        });

        test('should hide the marker actions', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
        });

        test('should display the marker actions', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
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
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        enableMarkerEdition: enableMarkerEdition,
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('enable-edition-mode-action'));

            expect(enableMarkerEdition).toHaveBeenCalled();
        });

        test('should delete the marker', async () => {
            const deleteMarkerFromSelectedMap = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        deleteMarkerFromTheMap: deleteMarkerFromSelectedMap,
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.click(screen.getByTestId('delete-action'));

            expect(deleteMarkerFromSelectedMap).toHaveBeenCalled();
        });

        test('should display premium actions', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                            isPremiumActionsDisplayed={true}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.getByText('Add assets')).toBeInTheDocument();
        });

        test('should hide premium actions', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                    })}>
                        <MarkerDetail
                            isMarkerActionsDisplayed={true}
                            isPremiumActionsDisplayed={false}
                        />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            expect(screen.queryByText('Add assets')).not.toBeInTheDocument();
        });
    });

    describe('Marker Edition Form', () => {
        test('should display the update button if the marker is already added on the map', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker({markerId: 'markerId'}),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            await waitFor(() => expect(screen.queryByTestId('update-action')).toBeInTheDocument())
        });

        test('should edit the marker properties', async () => {
            const editMarkerOnMap = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker({markerId: 'markerId'}),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                            editMarkerOnTheMap: editMarkerOnMap,
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('update-action'));

            await waitFor(() => expect(editMarkerOnMap).toHaveBeenCalled())
        });

        test('should display the update add if the marker is not added on the map', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker({markerId: ''}),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            await waitFor(() => expect(screen.queryByTestId('add-action')).toBeInTheDocument())
        });

        test('should add the marker on the map', async () => {
            const addMarkerOnSelectedMap = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker({markerId: ''}),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                            addMarkerToTheMap: addMarkerOnSelectedMap,
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('add-action'));

            await waitFor(() => expect(addMarkerOnSelectedMap).toHaveBeenCalled())
        });

        test('should go back the marker details from the marker edit form', async () => {
            const disableMarkerEdition = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker(),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                            disableMarkerEdition: disableMarkerEdition,
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('cancel-action'));

            await waitFor(() => expect(disableMarkerEdition).toHaveBeenCalled())
        });

        test('should close the search result drawer', async () => {
            const closeMarkerDrawer = jest.fn()
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker({markerId: ''}),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                            closeMarkerDrawer: closeMarkerDrawer,
                        })}>
                            <MarkerEditionForm/>
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                );
            });

            fireEvent.click(screen.getByTestId('cancel-action'));

            await waitFor(() => expect(closeMarkerDrawer).toHaveBeenCalled())
        });

        test('should edit the name of the marker', async () => {
            const editMarker = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        editMarker: editMarker,
                    })}>
                        <MarkerEditionForm/>
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            fireEvent.change(
                screen.getByTestId('marker-name'),
                {target: {value: 'new marker name'}}
            )

            await waitFor(() => expect(editMarker).toHaveBeenCalledWith('name', 'new marker name'))
        });

        test('should edit the address of the marker', async () => {
            const editMarker = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        editMarker: editMarker,
                    })}>
                        <MarkerEditionForm/>
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.change(
                screen.getByTestId('marker-address'),
                {target: {value: 'new marker address'}}
            )

            await waitFor(() => expect(editMarker).toHaveBeenCalledWith('address', 'new marker address'))
        });

        test('should edit the description of the marker', async () => {
            const editMarker = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        editMarker: editMarker,
                    })}>
                        <MarkerEditionForm/>
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            );

            fireEvent.change(
                screen.getByTestId('marker-description'),
                {target: {value: 'new marker description'}}
            )

            await waitFor(() => expect(editMarker).toHaveBeenCalledWith('description', 'new marker description'))
        });

        test('should edit the link of the marker', async () => {
            const editMarker = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        editMarker: editMarker,
                    })}>
                        <MarkerEditionForm />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )


            fireEvent.change(
                screen.getByTestId('marker-link'),
                {target: {value: 'http://new-url.com'}}
            )

            await waitFor(() => expect(editMarker).toHaveBeenCalledWith('link', 'http://new-url.com'))
        });

        test('should edit hideOnMapAccessibleThroughLink of the marker', async () => {
            const editMarker = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        editMarker: editMarker,
                    })}>
                        <MarkerEditionForm />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            fireEvent.click(screen.getByTestId('marker-hideOnMapAccessibleThroughLink').querySelector('input[type="checkbox"]'))

            await waitFor(() => expect(editMarker).toHaveBeenCalledWith('hideOnMapAccessibleThroughLink', true))
        });
    })

    describe('Read Only Marker Drawer', () => {
        test('should close the drawer', async () => {
            const closeMarkerDrawer = jest.fn()
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        closeMarkerDrawer: closeMarkerDrawer,
                    })}>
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
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({name: 'marker name'}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => false,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).not.toBeVisible();
        });

        test('should display marker information when the drawer is opened', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker({name: 'marker name'}),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => true,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByText('marker name')).toBeVisible();
        });

        test('should not display marker action', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => true,
                    })}>
                        <ReadOnlyMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument();
        });
    });

    describe('Edition Marker Drawer', () => {
        test('should display the marker edition form when the edition mode is enabled', async () => {
            act(() => {
                render(
                    <IntlProvider>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues({
                            openedMarker: aMarker(),
                            getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                            isMarkerDrawerOpened: () => true,
                            isMarkerEditionModeEnabled: true,
                        })}>
                            <EditionMarkerDrawer />
                        </InteractiveMapContext.Provider>
                    </IntlProvider>
                )
            });

            await waitFor(() => expect(screen.getByTestId('marker-edition-form')).toBeInTheDocument())
        });

        test('should display the marker details form when the edition mode is disabled', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    })}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-detail')).toBeInTheDocument();
        });

        test('should display marker action when the marker details are displayed', async () => {
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                    })}>
                        <EditionMarkerDrawer />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(screen.getByTestId('marker-action')).toBeInTheDocument();
        });

        test('should close the drawer when the props close is true', async () => {
            const closeMarkerDrawer = jest.fn();
            render(
                <IntlProvider>
                    <InteractiveMapContext.Provider value={interactiveMapContextValues({
                        openedMarker: aMarker(),
                        getMarkerIcon: () => {return {icon: 'bar', color: '#FFF'}},
                        isMarkerDrawerOpened: () => true,
                        isMarkerEditionModeEnabled: false,
                        closeMarkerDrawer: closeMarkerDrawer,
                    })}>
                        <EditionMarkerDrawer close />
                    </InteractiveMapContext.Provider>
                </IntlProvider>
            )

            expect(closeMarkerDrawer).toHaveBeenCalled();
        });

        test('should hide the add asset button for the non premium cartographer', async () => {
            render(
                <IntlProvider>
                    <AuthContext.Provider value={{
                        isPremiumCartographer: () => false,
                    }}>
                        <InteractiveMapContext.Provider value={interactiveMapContextValues()}>
                            <EditionMarkerDrawer />
                        </InteractiveMapContext.Provider>
                    </AuthContext.Provider>
                </IntlProvider>
            )

            expect(screen.queryByText('Add Asset')).not.toBeInTheDocument();
        });
    });
});
