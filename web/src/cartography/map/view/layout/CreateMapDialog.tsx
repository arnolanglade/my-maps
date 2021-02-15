import React, {ChangeEvent, useState} from "react";
import {useIntl} from "react-intl";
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
    isCreateMapDialogOpen: boolean,
    onClose: () => void,
    onCreationFormSubmit: (name: string, description: string) => Promise<void>,
}> = ({isCreateMapDialogOpen, onClose, onCreationFormSubmit}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [cartographersAllowedToEditMap, setCartographersAllowedToEditMap] = useState<Cartographer[]>([]);
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    const submitForm = async () => {
        try {
            const map = await onCreationFormSubmit(name, description);
            setName('');
            setDescription('');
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
        setFormErrors({});
        setName('');
        setDescription('');
    }

    return (
        <Dialog
            open={isCreateMapDialogOpen}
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
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)}
                    value={name}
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
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setDescription(e.target.value)}
                    value={description}
                />
                <CartographerAutocomplete
                    value={cartographersAllowedToEditMap}
                    label="cartography.cartographersAllowedToEditMap"
                    placeholder="cartography.addCartographer"
                    onChange={setCartographersAllowedToEditMap}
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
