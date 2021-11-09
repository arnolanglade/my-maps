import React from "react";
import {
    IconButton as Icon, List, ListItem, ListItemIcon, ListItemText, Switch,
} from "@material-ui/core";
import {Bluetooth, ChevronLeft, Face, Wifi} from "@material-ui/icons";
import {DrawerPaper, MenuDrawer, DrawerHeaderWithTitle, MarkerIcon} from "../../common";
import {Category} from "./domain";

const MarkerCategoryFilterDrawer: React.FC<{
    isDrawerOpened: boolean,
    markerCategories: Category[],
    onDrawerClose: () => void,
    onChange: (markerCategories: string[]) => void,
}> = ({
    isDrawerOpened,
    markerCategories,
    onDrawerClose,
    onChange,
}) => {
    const [markerCategoriesChecked, setMarkerCategoriesChecked] = React.useState<string[]>([]);

    const handleToggle = (value: string) => () => {
        const currentIndex = markerCategoriesChecked.indexOf(value);
        const newChecked = [...markerCategoriesChecked];

        if (currentIndex === -1) {
            newChecked.push(value);
        } else {
            newChecked.splice(currentIndex, 1);
        }

        onChange(newChecked);
        setMarkerCategoriesChecked(newChecked);
    };

    return (
        <MenuDrawer
            open={isDrawerOpened}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <Icon onClick={onDrawerClose}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>

            <List>
                {
                    markerCategories.map((category: Category) =>
                        <ListItem>
                            <ListItemIcon>
                                <MarkerIcon icon={category.icon} />
                            </ListItemIcon>
                            <ListItemText primary={category.code} />
                            <Switch
                                edge="end"
                                data-testid={`switch-${category.code}`}
                                onChange={handleToggle(category.code)}
                                checked={markerCategoriesChecked.indexOf(category.code) !== -1}
                            />
                        </ListItem>
                    )
                }
            </List>
        </MenuDrawer>
    );
};

export default MarkerCategoryFilterDrawer;
