import React, {useContext, useEffect, useState} from 'react';
import {useIntl} from "react-intl";
import {Chip, styled, TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps} from "@material-ui/lab/Autocomplete";
import {MarkerIcon} from "../../common";
import {Category} from "./domain";
import {askForAllCategories} from "./use-cases";
import {AuthContext} from "../../../application/auth";

export const CategoryOption = styled("span")(({theme}) => ({
    margin: theme.spacing(0, 1),
}));

const CategoryAutocomplete: React.FC<{
    value: Category[],
    onChange: (category: Category[]) => void,
}> = ({
    value,
    onChange,
}) => {
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<Category[]>([]);
    const authContext = useContext(AuthContext);

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await askForAllCategories();
            setCategories(categories);
        })();
    }, []);

    return (
        <Autocomplete
            multiple
            freeSolo={authContext.isAdmin()}
            options={categories}
            aria-label="categories-autocomplete"
            value={value}
            getOptionLabel={(option: Category) => option.label}
            getOptionSelected={(option: Category, value: Category): boolean => {
                return option.code === value.code;
            }}
            renderTags={(categories: Category[], getTagProps: AutocompleteGetTagProps) => {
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
                <>
                    <MarkerIcon icon={category.icon}/>
                    <CategoryOption>{category.label}</CategoryOption>
                </>
            )}
            renderInput={(params) => (
                <TextField
                    {...params}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    style={{marginTop: 0}}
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

