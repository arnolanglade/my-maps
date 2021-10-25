import React, {useEffect, useState} from 'react';
import { makeStyles } from '@mui/styles';
import {useIntl} from "react-intl";
import {Chip, TextField} from "@mui/material";
import Autocomplete, {AutocompleteRenderGetTagProps} from "@mui/material/Autocomplete";
import {MarkerIcon} from "../../../common";
import {Category} from "../domain";
import {askForAllCategories} from "../use-cases";

const useStyles = makeStyles((theme) => ({
    categoryOption: {
        margin: theme.spacing(0, 1),
    },
}));

const CategoryAutocomplete: React.FC<{
    value: Category[],
    onChange: (category: Category[]) => void,
}> = ({
          value,
          onChange
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<Category[]>([]);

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
            getOptionLabel={(option: Category) => option.label}
            getOptionSelected={(option: Category, value: Category): boolean => {
                return option.code === value.code;
            }}
            renderTags={(categories: Category[], getTagProps: AutocompleteRenderGetTagProps) => {
                return categories.map((category: Category, index: number) => (
                    <Chip
                        {...getTagProps({index})}
                        icon={<MarkerIcon icon={category.icon}/>}
                        variant="outlined"
                        key={index}
                        label={category.label}
                    />
                ))
            }}
            renderOption={(category: Category) => (
                <li>
                    <MarkerIcon icon={category.icon}/>
                    <span className={classes.categoryOption}>{category.label}</span>
                </li>
            )}
            renderInput={(params) => (
                <TextField
                    {...params}
                    variant="standard"
                    label={formatMessage({id: 'cartography.categories'})}
                    placeholder={formatMessage({id: 'cartography.addCategoriesToMarker'})}
                />
            )}
            onChange={(event: any, selectedCategories: (string | Category)[] | null) => {
                if (null !== selectedCategories) {
                    onChange(
                        selectedCategories.map((category: Category | string): Category => {
                            if (typeof category === "string") {
                                return new Category({code: category, icon: category});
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

