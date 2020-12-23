import React, {ChangeEvent, useContext, useState} from "react";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {createNewMap} from "../../map-service";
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
    onSuccessMapCreation: () => void,
}> = ({isCreateMapDialogOpen, closeDialog, onSuccessMapCreation}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    const createMap = async () => {
        try {
            await createNewMap(name);
            closeDialog();
            onSuccessMapCreation();
            setName('');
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
            </DialogContent>
            <DialogActions>
                <Button onClick={closeDialog} color="primary">
                    {formatMessage({id: 'cancel'})}
                </Button>
                <Button onClick={createMap} color="primary">
                    {formatMessage({id: 'create'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateMapDialog;
