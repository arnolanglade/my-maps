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

const CreateMapDialog: React.FC<{
    map?: Map,
    isCreateMapDialogOpen: boolean,
    closeDialog: () => void,
    onSuccessMapCreation: () => void,
}> = ({map, isCreateMapDialogOpen, closeDialog, onSuccessMapCreation}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();
    const context = useContext(Context);

    useEffect(() => {
        if (map) {
            setName(map.name);
        }
    }, [map]);

    const createMap = async () => {
        try {
            if (map) {
                await renameMap(map.mapId, name);
                toast.success(formatMessage({id: 'cartography.mapHaveBeenRename'}));
                map.name = name;
                context.displayMap(map)
            } else {
                await createNewMap(name);
                toast.success(formatMessage({id: 'cartography.mapHaveBeenCreated'}));
            }
            closeDialog();
            onSuccessMapCreation();
            setName('');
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
