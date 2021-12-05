import React, {ReactElement, useContext} from "react";
import {
    IconButton as Icon, List, ListItem, ListItemIcon, ListItemText, Switch,
} from "@material-ui/core";
import {Bluetooth, ChevronLeft, Face, Wifi} from "@material-ui/icons";
import {DrawerPaper, MenuDrawer, DrawerHeaderWithTitle, MarkerIcon} from "../../common";
import {Category} from "./domain";
import {InteractiveMapContext} from "../map/InteractiveMap";
import {FormattedMessage} from "react-intl";

export const OpenMarkerCategoryFilterDrawerButton: React.FC = () => {
    const context = useContext(InteractiveMapContext);

    return (
        <div data-testid="open-drawer" onClick={context.openSelectedMarkerCategoriesDrawer}>
fdfs
        </div>
    );
};

const MarkerCategoryFilterDrawer: React.FC = () => {
    const context = useContext(InteractiveMapContext);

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

    return (
        <MenuDrawer
            open={context.isMarkerCategoriesDrawerOpened}
            PaperProps={{ component : DrawerPaper }}
        >
            <DrawerHeaderWithTitle>
                <FormattedMessage id="cartography.markerCategoryList" />

                <Icon data-testid="close-drawer" onClick={context.closeSelectedMarkerCategoriesDrawer}>
                    <ChevronLeft/>
                </Icon>
            </DrawerHeaderWithTitle>

            <List>
                {
                    context.map.markerCategories().map((category: Category): ReactElement =>
                        <ListItem key={category.code}>
                            {/*<ListItemIcon>*/}
                            {/*    <MarkerIcon icon={category.icon}/>*/}
                            {/*</ListItemIcon>*/}
                            <ListItemText primary={category.code} />
                            <Switch
                                edge="end"
                                data-testid={`switch-${category.code}`}
                                onChange={handleToggle(category.code)}
                                checked={context.selectedMarkerCategories.indexOf(category.code) !== -1}
                            />
                        </ListItem>
                    )
                }
            </List>
        </MenuDrawer>
    );
};

export default MarkerCategoryFilterDrawer;
