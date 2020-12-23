import React, {ChangeEvent, useContext, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {toast} from "react-toastify";
import {createNewMap, renameMap, Map, getMap} from "../../map-service";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from "@material-ui/core";
import {Context} from '../MapEdition';

const RenameMapDialog: React.FC<{
    map?: Map,
    isRenameMapDialogOpen: boolean,
    closeDialog: () => void,
    onSuccessMapCreation: () => void,
}> = ({map, isRenameMapDialogOpen, closeDialog, onSuccessMapCreation}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();
    const context = useContext(Context);

    useEffect(() => {
        if (map) {
            setName(map.name);
        }
    }, [map]);

    const submitForm = async () => {
        try {
            if (!map) return;
            map.name = name;
            await renameMap(map.mapId, name);
            context.refreshDisplayedMap(map)
            closeDialog();
            onSuccessMapCreation();
            setName('');
            toast.success(formatMessage({id: 'cartography.mapHaveBeenRenamed'}));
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
            open={isRenameMapDialogOpen}
            fullWidth={true}
            onClose={closeDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">{formatMessage({id: 'cartography.renameNewMap'})}</DialogTitle>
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
                    {formatMessage({id: 'rename'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default RenameMapDialog;
