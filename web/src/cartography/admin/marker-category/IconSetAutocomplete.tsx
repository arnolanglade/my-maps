import React from "react";
import Autocomplete, {AutocompleteRenderInputParams} from "@material-ui/lab/Autocomplete";
import {styled, TextField} from "@material-ui/core";
import {iconSet, MarkerIcon} from "../../common";

const Option = styled("span")(({ theme }) => ({
    margin: theme.spacing(0, 1),
}));

const IconSetAutocomplete: React.FC<{
    value: string,
    className?: string,
    onChange: (selectedIcon: string) => void,
}> = ({
          value,
          className,
          onChange
      }) => (
    <Autocomplete
        options={iconSet.toArray()}
        className={className}
        defaultValue={value}
        fullWidth
        renderOption={(icon: string) => (
            <>
                <MarkerIcon icon={icon}/>
                <Option>{icon}</Option>
            </>
        )}
        renderInput={(params: AutocompleteRenderInputParams) => {
            const inputProps = params.inputProps as { value?: string }
            return <TextField
                {...params}
                variant="outlined"
                InputProps={{
                    ...params.InputProps,
                    startAdornment: <MarkerIcon icon={inputProps.value || ''}/>,
                }}
            />
        }}
        onChange={async (event: any, selectedIcon: string | null): Promise<void> => {
            onChange(selectedIcon ? selectedIcon : '');
        }}
    />
);
export {IconSetAutocomplete};