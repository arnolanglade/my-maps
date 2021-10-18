import React from 'react';
import {useIntl} from "react-intl";
import {DataGrid} from "@mui/x-data-grid";
import {CartographerDataGridRow} from "../../domain";

const CartographerDataGrid: React.FC<{
    cartographers: CartographerDataGridRow[]
}> = ({
    cartographers
}) => {
    const {formatMessage} = useIntl();

    return (
        <DataGrid
            pagination
            pageSize={25}
            rowsPerPageOptions={[25]}
            columns={[
                {
                    field: 'username',
                    headerName: formatMessage({id: 'username'}),
                    flex: 1,
                },
                {
                    field: 'isAdmin',
                    width: 150,
                    type: 'boolean',
                    disableColumnMenu: false,
                    headerName: formatMessage({id: 'isAdmin'}),
                }
            ]}
            rows={cartographers}
        />
    );
}

export default CartographerDataGrid;

