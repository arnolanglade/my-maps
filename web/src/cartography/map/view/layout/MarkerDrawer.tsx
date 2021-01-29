import React, {useEffect} from "react";
import {useIntl} from "react-intl";
import {makeStyles} from "@material-ui/core/styles";
import {Add, Delete, Edit, Check} from "@material-ui/icons";
import {Divider, Drawer, Grid, TextField, Chip} from "@material-ui/core";
import Autocomplete, {AutocompleteGetTagProps} from '@material-ui/lab/Autocomplete';
import {IconButton, MarkerIcon} from "../../../component";
import {
    MarkerCategory,
    extractIconFromCategories,
    Marker,
} from "../../domain";
import {CategoryAutocompleteOption} from "../../../category/domain";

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
    drawerPaper: {
        position: 'absolute',
        bottom: 0,
        [theme.breakpoints.down('sm')]: {
            width: '100%',
            height: 'calc(100vh - 307px)',
            top: 250,
        },
        [theme.breakpoints.up('sm')]: {
            width: drawerWidth,
            paddingTop: 55,
            height: 'calc(100vh - 119px)',
        },
    },
    markerAction: {
        textAlign: 'center',
    },
    markerName: {
        display: 'flex',
        alignItems: 'center',
        padding: theme.spacing(0, 1),
        // necessary for content to be below app bar
        ...theme.mixins.toolbar,
        justifyContent: 'flex-end',
    },
    markerInformation: {
        padding: theme.spacing(1),
    },
    markerCategory: {
        margin: theme.spacing(0.5, 0.5),
    },
    categoryOption: {
        margin: theme.spacing(0, 1),
    },
    textAlignCenter: {
        textAlign: 'center',
    },
}));

const MarkerTitle: React.FC<{
    icon: string,
}> = ({icon, children}) => {
    const classes = useStyles();

    return (
        <div className={classes.markerName}>
            <Grid container alignItems="stretch">
                <Grid item xs={1} className={classes.textAlignCenter}>
                    <MarkerIcon icon={icon}/>
                </Grid>
                <Grid item xs={11}>
                    {children}
                </Grid>
            </Grid>
        </div>
    );
};

const MarkerDetail: React.FC<{
    marker: Marker,
    isMarkerActionsDisplayed: boolean
    onDeleteMarkerFromMap: (marker: Marker) => void,
    onSwitchToMarkerEditionButtonClick: () => void,
}> = ({
          marker,
          isMarkerActionsDisplayed,
          onDeleteMarkerFromMap,
          onSwitchToMarkerEditionButtonClick
      }) => {
    const classes = useStyles();

    return (
        <>
            <MarkerTitle icon={marker.icon}>
                {marker.name}
            </MarkerTitle>
            <Divider/>
            {
                isMarkerActionsDisplayed &&
                <>
                    <div className={classes.markerAction} data-testid="marker-action">
                        <IconButton
                            id="update-action"
                            title="cartography.updateMarker"
                            placement="left"
                            onClick={onSwitchToMarkerEditionButtonClick}
                        >
                            <Edit/>
                        </IconButton>
                        <IconButton
                            id="delete-action"
                            title="cartography.deleteMarker"
                            placement="right"
                            onClick={() => onDeleteMarkerFromMap(marker)}
                        >
                            <Delete/>
                        </IconButton>
                    </div>
                    <Divider/>
                </>
            }

            <div className={classes.markerInformation}>
                {
                    marker.categories?.map(
                        category => {
                            return <Chip
                                key={category.code}
                                icon={<MarkerIcon icon={category.icon}/>}
                                className={classes.markerCategory}
                                label={category.code}
                                variant="outlined"
                            />
                        }
                    )
                }
                <p>
                    {marker.address}
                </p>
            </div>
        </>
    );
};

const MarkerEditionForm: React.FC<{
    marker: Marker,
    categories: CategoryAutocompleteOption[],
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
}> = ({
          marker,
          categories,
          onAddMarkerToMap,
          onEditMarkerOnMap
      }) => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const [markerName, setMarkerName] = React.useState<string>('');
    const [markerCategories, setMarkerCategories] = React.useState<MarkerCategory[]>([]);

    useEffect(() => {
        setMarkerName(marker.name);
        setMarkerCategories(marker.categories||[]);
    }, [marker]);

    return (
        <>
            <MarkerTitle icon={extractIconFromCategories(markerCategories)}>
                <TextField
                    value={markerName}
                    aria-label="marker-name"
                    fullWidth={true}
                    onChange={(event: React.ChangeEvent<HTMLInputElement>) => setMarkerName(event.target.value)}
                />
            </MarkerTitle>
            <Divider/>
            <div className={classes.markerAction} data-testid="marker-action">
                {
                    marker.addedToMap ?
                        <IconButton
                            id="update-action"
                            title="cartography.sendForm"
                            placement="right"
                            onClick={() => {
                                marker.categories = markerCategories;
                                marker.name = markerName;
                                onEditMarkerOnMap(marker);
                            }}
                        >
                            <Check/>
                        </IconButton>
                        :
                        <IconButton
                            id="add-action"
                            title="cartography.addMarker"
                            placement="right"
                            onClick={() => {
                                marker.categories = markerCategories;
                                marker.name = markerName;
                                onAddMarkerToMap(marker);
                            }}
                        >
                            <Add/>
                        </IconButton>
                }

            </div>
            <Divider/>
            <div className={classes.markerInformation}>
                <Autocomplete
                    multiple
                    freeSolo
                    options={categories}
                    aria-label="marker-categories"
                    value={markerCategories.map(category => {return {code: category.code, label: category.code, icon: category.icon}})}
                    getOptionLabel={(option: CategoryAutocompleteOption) => option.label}
                    getOptionSelected={(option: CategoryAutocompleteOption, value: CategoryAutocompleteOption): boolean => {
                        return option.code === value.code;
                    }}
                    renderTags={(categories: CategoryAutocompleteOption[], getTagProps: AutocompleteGetTagProps) => {
                        return categories.map((category: CategoryAutocompleteOption, index: number) => (
                            <Chip
                                {...getTagProps({index})}
                                icon={<MarkerIcon icon={category.icon}/>}
                                variant="outlined"
                                key={index}
                                label={category.label}
                            />
                        ))
                    }}
                    renderOption={(category: CategoryAutocompleteOption) => (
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
                    onChange={(event: any, selectedCategories: (string|CategoryAutocompleteOption)[] | null) => {
                        if (null !== selectedCategories) {
                            setMarkerCategories(
                                selectedCategories.map((category: CategoryAutocompleteOption|string): MarkerCategory => {
                                    if (typeof category === "string") {
                                        return {code: category, icon: category};
                                    }

                                    return {code: category.code, icon: category.icon};
                                })
                            );
                        }
                    }}
                />
                <p>
                    {marker.address}
                </p>
            </div>
        </>
    );
};

const MarkerDrawer: React.FC<{
    marker?: Marker,
    categories: CategoryAutocompleteOption[],
    isMarkerEditionModeEnabled: boolean,
    onSwitchMarkerEditionMode: (editionMode: boolean) => void,
    onAddMarkerToMap: (marker: Marker) => void,
    onEditMarkerOnMap: (marker: Marker) => void,
    onDeleteMarkerFromMap: (marker: Marker) => void,
}> = ({
          marker,
          categories,
          isMarkerEditionModeEnabled,
          onSwitchMarkerEditionMode,
          onAddMarkerToMap,
          onEditMarkerOnMap,
          onDeleteMarkerFromMap
      }) => {
    const classes = useStyles();

    return (
        <Drawer
            variant="persistent"
            anchor={'left'}
            open={Boolean(marker)}
            className={classes.drawer}
            classes={{
                paper: classes.drawerPaper,
            }}
        >
            {
                !isMarkerEditionModeEnabled && marker &&
                <MarkerDetail
                    marker={marker}
                    isMarkerActionsDisplayed={marker?.addedToMap || false}
                    onDeleteMarkerFromMap={onDeleteMarkerFromMap}
                    onSwitchToMarkerEditionButtonClick={() => onSwitchMarkerEditionMode(true)}
                />
            }
            {
                isMarkerEditionModeEnabled && marker &&
                <MarkerEditionForm
                    marker={marker}
                    categories={categories}
                    onAddMarkerToMap={onAddMarkerToMap}
                    onEditMarkerOnMap={onEditMarkerOnMap}
                />
            }
        </Drawer>
    );
};

export default MarkerDrawer;
