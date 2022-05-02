import React, {useEffect, useState} from 'react';
import {useIntl} from "react-intl";
import {TextField} from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import {Cartographer} from "../../../domain/cartographer/cartographer";
import {askForAllCartographers} from "../../../services/cartographer";

const CartographerAutocomplete: React.FC<{
    value?: Cartographer[],
    label: string,
    placeholder: string,
    onChange: (cartographer: Cartographer[]) => void,
}> = ({
          value,
          label,
          placeholder,
          onChange
      }) => {
    const {formatMessage} = useIntl();
    const [cartographers, setCartographers] = useState<Cartographer[]>([]);

    useEffect(() => {
        (async (): Promise<void> => {
            const cartographers = await askForAllCartographers();
            setCartographers(cartographers);
        })();
    }, []);

    return (
        <Autocomplete
            multiple
            options={cartographers}
            aria-label="cartographers-autocomplete"
            value={value||[]}
            getOptionLabel={(option: Cartographer) => option.username}
            getOptionSelected={(option: Cartographer, value: Cartographer): boolean => {
                return option.username === value.username;
            }}
            renderOption={(cartographer: Cartographer) => cartographer.username}
            renderInput={(params) => (
                <TextField
                    {...params}
                    variant="standard"
                    margin="dense"
                    InputLabelProps={{
                        shrink: true,
                    }}
                    label={formatMessage({id: label})}
                    placeholder={formatMessage({id: placeholder})}
                />
            )}
            onChange={(event: any, selectedCartographers: Cartographer[] | null) => {
                if (null !== selectedCartographers) {
                    onChange(
                        selectedCartographers.map((Cartographer: Cartographer): Cartographer => {
                            return Cartographer;
                        })
                    );
                }
            }}
        />
    );
}

export default CartographerAutocomplete;

