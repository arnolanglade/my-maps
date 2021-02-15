import React, {ChangeEvent, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {Map} from "../../domain";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from "@material-ui/core";
import CartographerAutocomplete from "../../../cartographer/view/layout/CartographerAutocomplete";
import {Cartographer} from "../../../cartographer";
import {toast} from "react-toastify";

const CreateMapDialog: React.FC<{
    map?: Map,
    onClose: () => void,
    onCreationFormSubmit: (name: string, description: string) => Promise<void>,
}> = ({map, onClose, onCreationFormSubmit}) => {
    const {formatMessage} = useIntl();
    const [currentMap, setMap] = useState<Map>();
    const [cartographersAllowedToEditMap, setCartographersAllowedToEditMap] = useState<Cartographer[]>([]);
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    useEffect(() => {
        setMap(map);
    }, [map]);

    if (!currentMap) {
        return null;
    }

    const submitForm = async () => {
        try {
            await onCreationFormSubmit(currentMap?.name(), currentMap?.description());
            setMap(undefined)
            setFormErrors({});
            toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        } catch (e) {
            const response = e.response;
            if (400 === response.status) {
                setFormErrors(response.data.errors);
            } else {
                toast.error(formatMessage({id: 'identity.formSubmissionError'}));
            }
        }
    };

    const closeDialog = () => {
        onClose();
        setMap(undefined)
        setFormErrors({});
    }

    return (
        <Dialog
            open={Boolean(currentMap)}
            fullWidth={true}
            onClose={closeDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">{formatMessage({id: 'cartography.createNewMap'})}</DialogTitle>
            <DialogContent>
                <TextField
                    error={Boolean(formErrors?.name)}
                    helperText={formErrors?.name}
                    autoFocus
                    margin="dense"
                    id="name"
                    label={formatMessage({id: 'name'})}
                    fullWidth
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setMap(currentMap?.editName(e.target.value))}
                    value={currentMap?.name()}
                />
                <TextField
                    error={Boolean(formErrors?.description)}
                    helperText={formErrors?.description}
                    margin="dense"
                    multiline
                    rows={4}
                    id="description"
                    label={formatMessage({id: 'description'})}
                    fullWidth
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setMap(currentMap?.editDescription(e.target.value))}
                    value={currentMap?.description()}
                />
                <CartographerAutocomplete
                    value={currentMap?.cartographersAllowedToEditMap()}
                    label="cartography.cartographersAllowedToEditMap"
                    placeholder="cartography.addCartographer"
                    onChange={(cartographers: Cartographer[]) => {
                        setMap(currentMap?.editCartographersAllowedToEditMap(cartographers))
                    }}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={closeDialog} color="primary">
                    {formatMessage({id: 'cancel'})}
                </Button>
                <Button onClick={submitForm} color="primary">
                    {formatMessage({id: 'create'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateMapDialog;
