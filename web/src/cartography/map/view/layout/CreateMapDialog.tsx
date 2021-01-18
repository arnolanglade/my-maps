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
    closeDialog: () => void,
    onCreationFormSubmit: (name: string) => Promise<{ [key:string]:string }|undefined>,
}> = ({isCreateMapDialogOpen, closeDialog, onCreationFormSubmit}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    const submitForm = async () => {
        const formErrors = await onCreationFormSubmit(name);
        if (formErrors) {
            setFormErrors(formErrors);
        } else {
            setName('');
        }
    };

    return (
        <Dialog
            open={isCreateMapDialogOpen}
            fullWidth={true}
            onClose={() => {
                closeDialog();
                setFormErrors({});
            }}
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
