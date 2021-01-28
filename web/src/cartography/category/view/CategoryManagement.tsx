import React from 'react';
import {makeStyles} from "@material-ui/core/styles";
import {useIntl} from "react-intl";
import {ColDef, DataGrid, ValueFormatterParams} from '@material-ui/data-grid';
import {Chip, TextField} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps, AutocompleteRenderInputParams} from "@material-ui/lab/Autocomplete";
import {iconSet} from "../../map/domain";
import MarkerIcon from "../../map/view/layout/MarkerIcon";
import {AppBar} from "../../../component";

const useStyles = makeStyles((theme) => ({
    container: {
        width: '100%',
        position: 'absolute',
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            height: 'calc(100vh - 56px)',
        },
        [theme.breakpoints.up('sm')]: {
            height: 'calc(100vh - 64px)',
        },
    },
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

    return (
        <div>
            <AppBar
                profile={{username: 'Pepito', email: 'pepito@gmail.com'}}
                locale="en"
                title="Category management"
                onOpenMenu={() => {}}
                onLogout={() => {}}
                onLanguageSwitch={(language:string) => {}}
            />
            <div className={classes.container}>
                <DataGrid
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
                                    renderTags={(icons: string[], getTagProps: AutocompleteGetTagProps) => {
                                        return icons.map((icon: string, index: number) => (
                                            <Chip
                                                {...getTagProps({index})}
                                                icon={<MarkerIcon icon={icon}/>}
                                                variant="outlined"
                                                key={index}
                                                label={icon}
                                            />
                                        ))
                                    }}
                                    renderOption={(icon: string) => (
                                        <>
                                            <MarkerIcon icon={icon}/>
                                            <span className={classes.iconOption}>{icon}</span>
                                        </>
                                    )}
                                    renderInput={(params: AutocompleteRenderInputParams) => {
                                        const inputProps = params.inputProps as {value?: string}
                                        return <TextField
                                            {...params}
                                            variant="outlined"
                                            InputProps={{
                                                ...params.InputProps,
                                                startAdornment: <MarkerIcon icon={inputProps.value||''}/>,
                                            }}
                                        />
                                    }}
                                    onChange={(event: any, selectedCategories: string | null): void => {
                                        if (null !== selectedCategories) {
                                            alert(selectedCategories);
                                        }
                                    }}
                                />
                            )
                        }
                    ] as ColDef[]}
                    rows={[
                        {id: 'bar', code: 'bar', icon: 'bar'},
                        {id: 'cat', code: 'cat', icon: ''},
                        {id: 'park', code: 'park', icon: 'restaurant'},
                        {id: 'cat-cat', code: 'cat-cat', icon: 'park'},
                    ]}
                />
            </div>
        </div>
    );
}

export default CategoryManagement;

