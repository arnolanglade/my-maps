import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import MarkerDrawer, {MarkerDetail} from "./MarkerDrawer";
import {Marker} from "./domain/marker";
import IntlProvider from "../../../application/i18n";
import {ToastContainer} from "react-toastify";

const aMarker = (state = {}) => new Marker({
    ...{
        markerId: 'markerId',
        mapboxId: 'poi.432565463563',
        icon: 'marker',
        latitude: 23.43212,
        longitude: 43.45432,
        name: 'Marker name',
        address: 'Marker address',
        description: 'marker description',
        link: 'marker link',
        color: '#FFF',
        categories: [
            {code: 'bar', icon: ''},
            {code: 'museum', icon: ''}
        ],
        addedToMap: true,
        hideOnMapAccessibleThroughLink: false
    },
    ...state
});

describe('Marker drawer', () => {
    describe('Marker details', () => {
        test('should display marker detail if edition mode is disabled', async () => {
            render(
                <IntlProvider>
                    <MarkerDrawer
                        marker={aMarker({
                            name: 'Marker name',
                            address: 'Marker address',
                            description: 'Marker description',
                            categories: [
                                {code: 'bar', icon: ''},
                                {code: 'museum', icon: ''}
                            ],
                            link: 'http://url.com',
                        })}
                        isMarkerEditionModeEnabled={false}
                        onAddMarkerToMap={jest.fn()}
                        onSwitchMarkerEditionMode={jest.fn()}
                        onDeleteMarkerFromMap={jest.fn()}
                        onEditMarkerOnMap={jest.fn()}
                        onMarkerUpdate={jest.fn()}
                    />
                </IntlProvider>
            );

            expect(screen.getByText('Marker name')).toBeInTheDocument();
            expect(screen.getByText('Marker description')).toBeInTheDocument();
            expect(screen.getByText('Marker address')).toBeInTheDocument();
            expect(screen.getByText('bar')).toBeInTheDocument();
            expect(screen.getByText('museum')).toBeInTheDocument();
            expect(screen.getByText('http://url.com')).toBeInTheDocument();

            expect(screen.getByTestId('delete-action')).toBeInTheDocument();
            expect(screen.getByTestId('update-action')).toBeInTheDocument();
        });

        test('should hide marker actions', async () => {
            render(
                <IntlProvider>
                    <MarkerDetail
                        marker={aMarker({
                            addedToMap: false,
                        })}
                        isMarkerActionsDisplayed={false}
                    />
                </IntlProvider>
            );

            expect(screen.queryByTestId('marker-action')).not.toBeInTheDocument()
        });

        test('should copy the marker description when cartographer click on it', async () => {
            render(
                <IntlProvider>
                    <MarkerDetail
                        marker={aMarker({
                            address: 'Marker address',
                        })}
                        isMarkerActionsDisplayed={false}
                    />
                    <ToastContainer
                        position="bottom-right"
                        pauseOnFocusLoss
                    />
                </IntlProvider>
            );

            fireEvent.click(screen.getByText('Marker address'));

            await waitFor(() => {
                expect(screen.queryByText('Copied')).toBeInTheDocument()
            })
        });
    });

    describe('Marker edition form', () => {
        test('should displays the marker form if marker edition mode is enabled', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MarkerDrawer
                            marker={aMarker()}
                            isMarkerEditionModeEnabled={true}
                            onSwitchMarkerEditionMode={jest.fn()}
                            onAddMarkerToMap={jest.fn()}
                            onDeleteMarkerFromMap={jest.fn()}
                            onEditMarkerOnMap={jest.fn()}
                            onMarkerUpdate={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            expect(screen.getByTestId('marker-edition-form')).toBeInTheDocument();
        });

        test('should display the add button if the marker is not added to the map', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MarkerDrawer
                            marker={aMarker({
                                addedToMap: false,
                            })}
                            isMarkerEditionModeEnabled={true}
                            onSwitchMarkerEditionMode={jest.fn()}
                            onAddMarkerToMap={jest.fn()}
                            onDeleteMarkerFromMap={jest.fn()}
                            onEditMarkerOnMap={jest.fn()}
                            onMarkerUpdate={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            expect(screen.getByTestId('add-action')).toBeInTheDocument();
        });

        test('should display the update button if the marker is added to the map', async () => {
            HttpMock.onGet('/categories').reply(200, []);

            await act(async () => {
                render(
                    <IntlProvider>
                        <MarkerDrawer
                            marker={aMarker({
                                addedToMap: true,
                            })}
                            isMarkerEditionModeEnabled={true}
                            onSwitchMarkerEditionMode={jest.fn()}
                            onAddMarkerToMap={jest.fn()}
                            onDeleteMarkerFromMap={jest.fn()}
                            onEditMarkerOnMap={jest.fn()}
                            onMarkerUpdate={jest.fn()}
                        />
                    </IntlProvider>
                );
            });

            expect(screen.getByTestId('update-action')).toBeInTheDocument();
        });
    });
});
