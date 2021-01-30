import React, {useEffect, useState} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {ColDef, DataGrid, ValueFormatterParams} from '@material-ui/data-grid';
import {PageLayout, iconSet, IconSetAutocomplete} from "../../component";
import {changeCategoryIcon, getAllCategoriesToDisplayDatagrid} from "../use-case";
import {CategoryDatagridRow} from "../domain";

const useStyles = makeStyles((theme) => ({
    iconAutocomplete: {
        lineHeight: '38px'
    },
}));

const CategoryManagement: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [categories, setCategories] = useState<CategoryDatagridRow[]>([]);

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await getAllCategoriesToDisplayDatagrid();
            setCategories(categories);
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
                            <IconSetAutocomplete
                                value={params.value as string}
                                className={classes.iconAutocomplete}
                                onChange={async (selectedIcon: string) => {
                                    await changeCategoryIcon(params.getValue('code') as string, selectedIcon)
                                }}
                            />
                        )
                    }
                ] as ColDef[]}
                rows={categories}
            />
        </PageLayout>
    );
}

export default CategoryManagement;

