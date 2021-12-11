import React, {ChangeEvent, ReactElement, useContext, useEffect, useState} from "react";
import {
    Divider, IconButton, List, ListItem, ListItemIcon, ListItemText, styled, Switch, Typography,
} from "@material-ui/core";
import {ChevronLeft, FilterList} from "@material-ui/icons";
import {DrawerPaper, MarkerIcon, MenuDrawer} from "../../common";
import {InteractiveMapContext} from "../map/InteractiveMap";
import {FormattedMessage, useIntl} from "react-intl";

const DrawerTitle = styled(Typography)(({ theme }) => ({
    padding: theme.spacing(1),
    width: '100%',
    display: 'flex',
    alignItems: 'center',
}));

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));

const OpenDrawerButton = styled(IconButton)(({ theme }) => ({
    position: 'fixed',
    top: 73,
    left: 10,
    padding: '6px 3px',
    zIndex: 1000,
    backgroundColor: '#FFFFFF',
    border: '1px solid #C0C0C0',
    borderRadius: 6,
    [theme.breakpoints.down('sm')]: {
        top: 66,
        left: 10,
        padding: '12px 7px',
    },
    '&:hover': {
        backgroundColor: '#F0F0F0',
    }
}));

export const OpenMarkerCategoryFilterDrawerButton: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <OpenDrawerButton
            data-testid="open-drawer"
            onClick={context.openSelectedMarkerCategoriesDrawer}
        >
            <FilterList />
        </OpenDrawerButton>
    );
};

const MarkerCategoryFilterDrawer: React.FC<{close?: boolean}> = ({close}) => {
    const {locale} = useIntl();
    const context = useContext(InteractiveMapContext);
    const [areMarkerCategoriesSelected, setAreMarkerCategoriesSelected] = useState(true);

    useEffect(() => {
        if (context.selectedMarkerCategories.length !== context.map.markerCategories().length) {
            setAreMarkerCategoriesSelected(false);
        } else {
            setAreMarkerCategoriesSelected(true);
        }
    }, [context.selectedMarkerCategories, context.map]);

    const handleToggle = (value: string) => () => {
        const currentIndex = context.selectedMarkerCategories.indexOf(value);
        const newChecked = [...context.selectedMarkerCategories];

        if (currentIndex === -1) {
            newChecked.push(value);
        } else {
            newChecked.splice(currentIndex, 1);
        }

        context.toggleSelectedMarkerCategories(newChecked);
    };

    const toggleMarkerSelection = (isChecked: boolean) => {
        !isChecked ? context.toggleSelectedMarkerCategories([]) : context.toggleSelectedMarkerCategories(context.map.markerCategories());
        setAreMarkerCategoriesSelected(isChecked);
    };

    if (close) {
        context.closeSelectedMarkerCategoriesDrawer();
    }

    return (
        <MenuDrawer
            open={context.isMarkerCategoriesDrawerOpened}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeader>
                <DrawerTitle>
                    <FormattedMessage id="cartography.markerCategoryList" />
                </DrawerTitle>
                <IconButton data-testid="close-drawer" onClick={context.closeSelectedMarkerCategoriesDrawer}>
                    <ChevronLeft/>
                </IconButton>
            </DrawerHeader>

            <Divider/>

            <List>
                <ListItem key="all">
                    <ListItemText primary="" />
                    <Switch
                        edge="end"
                        data-testid={`toggle-marker-categories-selection`}
                        onChange={(event: ChangeEvent<HTMLInputElement>) => toggleMarkerSelection(event.target.checked)}
                        checked={areMarkerCategoriesSelected}
                    />
                </ListItem>
                {
                    context.map.markerCategories().map((categoryCode: string): ReactElement =>
                        <ListItem key={categoryCode}>
                            <ListItemIcon>
                                <MarkerIcon icon={context.getMarkerIconByCategoryCode(categoryCode)?.icon||''}/>
                            </ListItemIcon>
                            <ListItemText primary={context.getMarkerIconByCategoryCode(categoryCode)?.label[locale]||categoryCode} />
                            <Switch
                                edge="end"
                                data-testid={`switch-${categoryCode}`}
                                onChange={handleToggle(categoryCode)}
                                checked={context.selectedMarkerCategories.indexOf(categoryCode) !== -1}
                            />
                        </ListItem>
                    )
                }
            </List>
        </MenuDrawer>
    );
};

export default MarkerCategoryFilterDrawer;