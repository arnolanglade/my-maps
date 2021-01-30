import React, {useEffect, useState} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {Chip, TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps} from "@material-ui/lab/Autocomplete";
import {MarkerIcon} from "../../../component";
import {CategoryAutocompleteOption} from "../../domain";
import {askForAllCategories} from "../../use-case";

const useStyles = makeStyles((theme) => ({
    categoryOption: {
        margin: theme.spacing(0, 1),
    },
}));

const CategoryAutocomplete: React.FC<{
    value: CategoryAutocompleteOption[],
    onChange: (category: CategoryAutocompleteOption[]) => void,
}> = ({
          value,
          onChange
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<CategoryAutocompleteOption[]>([]);

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await askForAllCategories();
            setCategories(categories);
        })();
    }, []);

    return (
        <Autocomplete
            multiple
            freeSolo
            options={categories}
            aria-label="categories-autocomplete"
            value={value}
            getOptionLabel={(option: CategoryAutocompleteOption) => option.label}
            getOptionSelected={(option: CategoryAutocompleteOption, value: CategoryAutocompleteOption): boolean => {
                return option.code === value.code;
            }}
            renderTags={(categories: CategoryAutocompleteOption[], getTagProps: AutocompleteGetTagProps) => {
                return categories.map((category: CategoryAutocompleteOption, index: number) => (
                    <Chip
                        {...getTagProps({index})}
                        icon={<MarkerIcon icon={category.icon}/>}
                        variant="outlined"
                        key={index}
                        label={category.label}
                    />
                ))
            }}
            renderOption={(category: CategoryAutocompleteOption) => (
                <>
                    <MarkerIcon icon={category.icon}/>
                    <span className={classes.categoryOption}>{category.label}</span>
                </>
            )}
            renderInput={(params) => (
                <TextField
                    {...params}
                    variant="standard"
                    label={formatMessage({id: 'cartography.categories'})}
                    placeholder={formatMessage({id: 'cartography.addCategoriesToMarker'})}
                />
            )}
            onChange={(event: any, selectedCategories: (string | CategoryAutocompleteOption)[] | null) => {
                if (null !== selectedCategories) {
                    onChange(
                        selectedCategories.map((category: CategoryAutocompleteOption | string): CategoryAutocompleteOption => {
                            if (typeof category === "string") {
                                return {code: category, label: category, icon: category};
                            }

                            return category;
                        })
                    );
                }
            }}
        />
    );
}

export default CategoryAutocomplete;

