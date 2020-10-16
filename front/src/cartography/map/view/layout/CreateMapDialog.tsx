import React, {ChangeEvent, useState} from "react";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from "@material-ui/core";
import {useIntl} from "react-intl";
import {createNewMap} from "../../map-service";
import {toast} from "react-toastify";
import Alert from "@material-ui/lab/Alert";

const CreateMapDialog: React.FC<{
    isCreateMapDialogOpen: boolean,
    closeDialog: () => void,
}> = ({isCreateMapDialogOpen, closeDialog}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [submissionFormFailed, setSubmissionFormFailed] = useState<boolean>(false);

    const createMap = async () => {
        try {
            await createNewMap(name);
            closeDialog();
            toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
        } catch (e) {
            setSubmissionFormFailed(true);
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
                {
                    submissionFormFailed &&
                    <Alert severity="error">{formatMessage({id: 'identity.loginError'})}</Alert>
                }
                <TextField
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
