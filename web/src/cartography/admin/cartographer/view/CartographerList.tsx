import React, {useEffect, useState} from 'react';
import {useIntl} from "react-intl";
import {GridColDef, DataGrid, GridValueFormatterParams} from '@mui/x-data-grid';
import PageLayout from "../../../PageLayout";
import AdminMenuDrawer from "../../component/AdminMenuDrawer";

const CartographerList: React.FC = () => {
    const {formatMessage} = useIntl();
    const [isDrawerOpen, setDrawerOpen] = useState<boolean>(false);
    //const [categories, setCategories] = useState<CategoryDatagridRow[]>([]);

    useEffect(() => {
    }, []);

    const openDrawer = () => {
        setDrawerOpen(true);
    }

    const closeDrawer = () => {
        setDrawerOpen(false);
    }

    return (
        <PageLayout
            title={formatMessage({id: "cartography.cartographerList"})}
            onOpenMenu={openDrawer}
        >
            <AdminMenuDrawer
                isDrawerOpen={isDrawerOpen}
                onDrawerClose={closeDrawer}
            />

            <DataGrid
                pagination
                pageSize={20}
                columns={[
                    {
                        field: 'username',
                        headerName: formatMessage({id: 'username'}),
                        flex: 1,
                    },
                    {
                        field: 'isAdmin',
                        width: 300,
                        headerName: formatMessage({id: 'icon'}),
                    }
                ] as GridColDef[]}
                rows={[]}
            />
        </PageLayout>
    );
}

export default CartographerList;

