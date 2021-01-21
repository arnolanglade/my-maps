import React, {ChangeEvent, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {Map} from "../../map-service";
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
} from "@material-ui/core";

const RenameMapDialog: React.FC<{
    map?: Map,
    closeDialog: () => void,
    onRenamingFormSubmit: (name: string, description: string) => Promise<{ [key:string]:string }|undefined>,
}> = ({map, closeDialog, onRenamingFormSubmit}) => {
    const {formatMessage} = useIntl();
    const [name, setName] = useState<string>('');
    const [description, setDescription] = useState<string>('');
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();

    useEffect(() => {
        if (map) {
            setName(map.name);
            setDescription(map.description);
        }
    }, [map]);

    const submitForm = async () => {
        const formErrors = await onRenamingFormSubmit(name, description);
        if (formErrors) {
            setFormErrors(formErrors);
        } else {
            setName('');
            setDescription('');
        }
    };

    return (
        <Dialog
            open={Boolean(map)}
            fullWidth={true}
            onClose={() => {
                closeDialog();
                setFormErrors({});
            }}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">{formatMessage({id: 'cartography.renameMap'})}</DialogTitle>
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
                    {formatMessage({id: 'rename'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default RenameMapDialog;
