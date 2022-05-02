import React, {useContext} from 'react';
import {useIntl} from "react-intl";
import {Chip, styled, TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps} from "@material-ui/lab/Autocomplete";
import {MarkerIcon} from "../../../../common";
import {MarkerCategory} from "../../../domain/marker-category/marker-category";
import {AuthContext} from "../../../../../application/auth";

export const CategoryOption = styled("span")(({theme}) => ({
    margin: theme.spacing(0, 1),
}));

const CategoryAutocomplete: React.FC<{
    markerCategories: MarkerCategory[],
    value: MarkerCategory[],
    onChange: (category: MarkerCategory[]) => void,
}> = ({
    markerCategories,
    value,
    onChange,
}) => {
    const {formatMessage, locale} = useIntl();
    const authContext = useContext(AuthContext);

    return (
        <Autocomplete
            multiple
            freeSolo={authContext.isAdmin()}
            options={markerCategories}
            aria-label="categories-autocomplete"
            value={value}
            getOptionLabel={(option: MarkerCategory) => option.label(locale)}
            getOptionSelected={(option: MarkerCategory, value: MarkerCategory): boolean => {
                return option.code === value.code;
            }}
            renderTags={(categories: MarkerCategory[], getTagProps: AutocompleteGetTagProps) => {
                return categories.map((category: MarkerCategory, index: number) => (
                    <Chip
                        {...getTagProps({index})}
                        icon={<MarkerIcon icon={category.icon}/>}
                        variant="outlined"
                        key={index}
                        label={category.label(locale)}
                    />
                ))
            }}
            renderOption={(category: MarkerCategory) => (
                <>
                    <MarkerIcon icon={category.icon}/>
                    <CategoryOption>{category.label(locale)}</CategoryOption>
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
            onChange={(event: any, selectedCategories: (string | MarkerCategory)[] | null) => {
                if (null !== selectedCategories) {
                    onChange(
                        selectedCategories.map((category: MarkerCategory | string): MarkerCategory => {
                            if (typeof category === "string") {
                                return new MarkerCategory(
                                    {code: category, icon: category, iconColor: '', labelEn: category, labelFr: ''}
                                );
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

