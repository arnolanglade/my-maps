import React, {useEffect, useState} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {Chip, TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps} from "@material-ui/lab/Autocomplete";
import {MarkerIcon} from "../../../component";
import {CategoryClass} from "../../domain";
import {askForAllCategories} from "../../use-case";

const useStyles = makeStyles((theme) => ({
    categoryOption: {
        margin: theme.spacing(0, 1),
    },
}));

const CategoryAutocomplete: React.FC<{
    value: CategoryClass[],
    onChange: (category: CategoryClass[]) => void,
}> = ({
          value,
          onChange
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<CategoryClass[]>([]);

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
            getOptionLabel={(option: CategoryClass) => option.label}
            getOptionSelected={(option: CategoryClass, value: CategoryClass): boolean => {
                return option.code === value.code;
            }}
            renderTags={(categories: CategoryClass[], getTagProps: AutocompleteGetTagProps) => {
                return categories.map((category: CategoryClass, index: number) => (
                    <Chip
                        {...getTagProps({index})}
                        icon={<MarkerIcon icon={category.icon}/>}
                        variant="outlined"
                        key={index}
                        label={category.label}
                    />
                ))
            }}
            renderOption={(category: CategoryClass) => (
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
            onChange={(event: any, selectedCategories: (string | CategoryClass)[] | null) => {
                if (null !== selectedCategories) {
                    onChange(
                        selectedCategories.map((category: CategoryClass | string): CategoryClass => {
                            if (typeof category === "string") {
                                return new CategoryClass({code: category, icon: category});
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

