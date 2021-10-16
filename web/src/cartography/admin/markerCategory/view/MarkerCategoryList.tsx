import React, {useEffect, useState} from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {GridColDef, DataGrid, GridValueFormatterParams} from '@material-ui/data-grid';
import {IconSetAutocomplete} from "../../../component";
import {changeCategoryIcon, getAllCategoriesToDisplayDatagrid} from "../use-case";
import {CategoryDatagridRow} from "../domain";
import {
    Divider,
    Drawer,
    IconButton as Icon,
    List,
    ListItem,
    ListItemText,
    Typography
} from "@material-ui/core";
import {ChevronLeft} from "@material-ui/icons";
import {useHistory} from "react-router-dom";
import {toast} from "react-toastify";
import PageLayout from "../../../PageLayout";

const drawerWidth = 500;

const useStyles = makeStyles((theme) => ({
    drawer: {
        flexShrink: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
        },
    },
    drawerTitle: {
        padding: theme.spacing(1),
        width: '100%'
    },
    drawerPaper: {
        position: 'absolute',
        zIndex: 1300,
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
            height: 'calc(100vh - 56px)',
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
            height: 'calc(100vh - 64px)',
        },
    },
    drawerHeader: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    iconAutocomplete: {
        lineHeight: '38px'
    },
}));

const MarkerCategoryList: React.FC = () => {
    const classes = useStyles();
    const history = useHistory();
    const {formatMessage} = useIntl();
    const [isDrawerOpen, setDrawerOpen] = useState<boolean>(false);
    const [categories, setCategories] = useState<CategoryDatagridRow[]>([]);

    useEffect(() => {
        (async (): Promise<void> => {
            const categories = await getAllCategoriesToDisplayDatagrid();
            setCategories(categories);
        })();
    }, []);

    const openDrawer = () => {
        setDrawerOpen(true);
    }

    const closeDrawer = () => {
        setDrawerOpen(false);
    }

    const changeIcon = async (code: string, icon: string) => {
        try {
            await changeCategoryIcon(code, icon);
            toast.success(formatMessage({id: 'cartography.categoryIconHaveBeenChanged'}));
        } catch (e) {
            toast.error(formatMessage({id: 'identity.formSubmissionError'}));
        }
    }

    return (
        <PageLayout
            title={formatMessage({id: "cartography.MarkerCategoryList"})}
            onOpenMenu={openDrawer}
        >
            <Drawer
                variant="persistent" anchor={'left'}
                open={isDrawerOpen}
                className={classes.drawer}
                classes={{
                    paper: classes.drawerPaper,
                }}
            >
                <div className={classes.drawerHeader}>
                    <Typography variant="h5" className={classes.drawerTitle}>
                        {formatMessage({id: 'administration'})}
                    </Typography>
                    <Icon onClick={closeDrawer}>
                        <ChevronLeft/>
                    </Icon>
                </div>

                <Divider/>

                <List>
                        <ListItem
                            button
                            onClick={() => {
                                history.push('/categories');
                            }}
                        >
                            <ListItemText
                                primary={formatMessage({id: "cartography.MarkerCategoryList"})}
                            />
                        </ListItem>
                        <ListItem
                            button
                            onClick={() => {
                                closeDrawer();
                                history.push('/maps');
                            }}
                        >
                            <ListItemText
                                primary={formatMessage({id: 'cartography.mapEdition'})}
                            />
                        </ListItem>
                </List>
            </Drawer>

            <DataGrid
                pagination
                pageSize={20}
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
                        renderCell: (params: GridValueFormatterParams) => (
                            <IconSetAutocomplete
                                value={params.value as string}
                                className={classes.iconAutocomplete}
                                onChange={async (selectedIcon: string) => {
                                    await changeIcon(params.getValue(params.id, 'code') as string, selectedIcon)
                                }}
                            />
                        )
                    }
                ] as GridColDef[]}
                rows={categories}
            />
        </PageLayout>
    );
}

export default MarkerCategoryList;

