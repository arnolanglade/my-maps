import React, {useEffect, useState} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {ColDef, DataGrid, RowModel, ValueFormatterParams} from '@material-ui/data-grid';
import {TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteRenderInputParams} from "@material-ui/lab/Autocomplete";
import {iconSet} from "../../map/domain";
import {PageLayout, MarkerIcon} from "../../component";
import {askForAllCategories} from "../use-case";
import {Category} from "../domain";

const useStyles = makeStyles((theme) => ({
    iconAutocomplete: {
        // width: '100%',
        lineHeight: '38px'
    },
    iconOption: {
        margin: theme.spacing(0, 1),
    },
}));

const CategoryManagement: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<RowModel[]>();

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await askForAllCategories();
            setCategories(
                categories.map((category: Category) => {
                    return {
                        ...category,
                        ...{id: category.code}
                    }
                })
            );
        })();
    }, []);

    return (
        <PageLayout
            title={formatMessage({id: "cartography.categoryManagement"})}
            onOpenMenu={() => {
            }}
        >
            <DataGrid
                pagination
                pageSize={20}
                disableColumnMenu
                columns={[
                    {
                        field: 'code',
                        headerName: formatMessage({id: 'category'}),
                        flex: 1,
                    },
                    {
                        field: 'icon',
                        width: 300,
                        headerName: formatMessage({id: 'icon'}),
                        renderCell: (params: ValueFormatterParams) => (
                            <Autocomplete
                                options={iconSet}
                                className={classes.iconAutocomplete}
                                defaultValue={params.value as string}
                                fullWidth
                                renderOption={(icon: string) => (
                                    <>
                                        <MarkerIcon icon={icon}/>
                                        <span className={classes.iconOption}>{icon}</span>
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
                                onChange={(event: any, selectedCategories: string | null): void => {
                                    if (null !== selectedCategories) {
                                        alert(params.getValue('code') + '---' + selectedCategories);
                                    }
                                }}
                            />
                        )
                    }
                ] as ColDef[]}
                rows={categories||[]}
            />
        </PageLayout>
    );
}

export default CategoryManagement;

