import React from 'react';
import {act, fireEvent, render, screen, waitFor} from '@testing-library/react';
import IntlProvider from "../../../../../../application/i18n";
import {aMarker, aSearchResultMarker} from "../../../../domain/map/marker.test";
import {MarkerEditionForm} from "./MarkerEditionForm";

describe('MarkerEditionForm', () => {
    test('should display the edit button when the marker is already added on the map', async () => {
        act(() => {
            render(
                <IntlProvider>
                    <MarkerEditionForm
                        marker={aMarker()}
                        markerCategories={[]}
                        onCancelMarkerEdition={jest.fn()}
                        onSaveMarker={jest.fn()}
                    />
                </IntlProvider>
            );
        });

        await waitFor(() => expect(screen.getByText('Validate')).toBeInTheDocument())
        expect(screen.getByTestId('edit-icon')).toBeInTheDocument()
    });

    test('should display the add button when the marker is already added on the map', async () => {
        act(() => {
            render(
                <IntlProvider>
                    <MarkerEditionForm
                        marker={aSearchResultMarker()}
                        markerCategories={[]}
                        onCancelMarkerEdition={jest.fn()}
                        onSaveMarker={jest.fn()}
                    />
                </IntlProvider>
            );
        });

        await waitFor(() => expect(screen.getByText('Add')).toBeInTheDocument())
        expect(screen.getByTestId('add-icon')).toBeInTheDocument()
    });

    test('should call the onCancelEdition callback when the cancel button is clicked', async () => {
        const onCancelButton = jest.fn();
        act(() => {
            render(
                <IntlProvider>
                    <MarkerEditionForm
                        marker={aMarker()}
                        markerCategories={[]}
                        onCancelMarkerEdition={onCancelButton}
                        onSaveMarker={jest.fn()}
                    />
                </IntlProvider>
            );
        });

        fireEvent.click(screen.getByText('Cancel'));

        await waitFor(() => expect(onCancelButton).toHaveBeenCalled())
    });

    test('should call the onSaveMarker callback when the edit/add button is clicked', async () => {
        const onSaveMarker = jest.fn()
        const marker = aMarker();
        act(() => {
            render(
                <IntlProvider>
                    <MarkerEditionForm
                        marker={marker}
                        markerCategories={[]}
                        onCancelMarkerEdition={jest.fn()}
                        onSaveMarker={onSaveMarker}
                    />
                </IntlProvider>
            );
        });

        fireEvent.click(screen.getByText('Validate'));

        await waitFor(() => expect(onSaveMarker).toHaveBeenCalledWith(marker))
    });
})
