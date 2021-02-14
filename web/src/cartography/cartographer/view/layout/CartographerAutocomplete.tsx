import React, {useEffect, useState} from 'react';
import {useIntl} from "react-intl";
import {TextField} from "@material-ui/core";
import Autocomplete from "@material-ui/lab/Autocomplete";
import {Cartographer} from "../../domain";
import {searchCartographers} from "../../use-case";
import {makeStyles} from "@material-ui/core/styles";

const useStyles = makeStyles((theme) => ({
    autocomplete: {
        marginTop: 8,
        marginBottom: 4,
    },
}));


const CartographerAutocomplete: React.FC<{
    value: Cartographer[],
    label: string,
    placeholder: string,
    onChange: (cartographer: Cartographer[]) => void,
}> = ({
          value,
          label,
          placeholder,
          onChange
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [cartographers, setCartographers] = useState<Cartographer[]>([]);

    useEffect(() => {
        (async (): Promise<void> => {
            const cartographers = await searchCartographers();
            setCartographers(cartographers);
        })();
    }, []);

    return (
        <Autocomplete
            multiple
            options={cartographers}
            aria-label="cartographers-autocomplete"
            value={value}
            className={classes.autocomplete}
            getOptionLabel={(option: Cartographer) => option.username}
            getOptionSelected={(option: Cartographer, value: Cartographer): boolean => {
                return option.username === value.username;
            }}
            renderOption={(cartographer: Cartographer) => cartographer.username}
            renderInput={(params) => (
                <TextField
                    {...params}
                    variant="standard"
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

