import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {IntlProvider} from "react-intl";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "./IconButton";

describe('Icon Button', () => {
    test('onClick function is triggered when someone clicks on the button', async () => {
        const onClick = jest.fn();
        render(
            <IntlProvider locale='en' messages={{
                "title": "Button title",
            }}>
                    <IconButton
                        id='button-id'
                        title='title'
                        onClick={onClick}
                    >
                        <DeleteIcon/>
                    </IconButton>
            </IntlProvider>
        );

        fireEvent.click(screen.getByTestId('button-id'));
        expect(onClick).toHaveBeenCalled();
    });
});
