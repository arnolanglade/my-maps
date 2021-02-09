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

const CreateMapDialog: React.FC<{
    isCreateMapDialogOpen: boolean,
    onClose: () => void,
    onCreationFormSubmit: (name: string, description: string) => Promise<{ [key:string]:string }|undefined>,
}> = ({isCreateMapDialogOpen, onClose, onCreationFormSubmit}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    const submitForm = async () => {
        const formErrors = await onCreationFormSubmit(name, description);
        if (formErrors) {
            setFormErrors(formErrors);
        } else {
            setName('');
            setDescription('');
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
