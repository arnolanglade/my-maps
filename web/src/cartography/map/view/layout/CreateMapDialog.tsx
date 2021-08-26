import React, {ChangeEvent, useEffect, useState} from "react";
import {useIntl} from "react-intl";
import {Map} from "../../domain";
import {Cartographer} from "../../../cartographer";
import {
    Button,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel, InputAdornment,
    TextField,
} from "@material-ui/core";
import CartographerAutocomplete from "../../../cartographer/view/layout/CartographerAutocomplete";
import {Done, FileCopy} from '@material-ui/icons';
import {toast} from "react-toastify";
import {CopyToClipboard} from 'react-copy-to-clipboard';
import { green } from '@material-ui/core/colors';

const CreateMapDialog: React.FC<{
    map?: Map,
    onClose: () => void,
    onFormSubmition: (map: Map) => Promise<void>,
}> = ({map, onClose, onFormSubmition}) => {
    const {formatMessage} = useIntl();
    const [workingMap, setWorkingMap] = useState<Map>();
    const [formErrors, setFormErrors] = useState<{ [key:string]:string }>();
    const [urlCopied, setUrlCopied] = useState<boolean>(false);

    useEffect(() => {
        setWorkingMap(map);
    }, [map]);

    const submitForm = async () => {
        try {
            if (workingMap) {
                await onFormSubmition(workingMap);
            }
            setWorkingMap(undefined)
            setFormErrors({});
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
        setWorkingMap(undefined)
        setFormErrors({});
        setUrlCopied(false);
    }

    const getReadOnlyMapUrl = () => {
        return window.location.protocol+'//'+window.location.host+'/maps/view/'+workingMap?.mapId();
    }

    return (
        <Dialog
            open={Boolean(workingMap)}
            fullWidth={true}
            onClose={closeDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">
                {formatMessage({id: map?.mapId() ? 'cartography.editMap' : 'cartography.createNewMap'})}
            </DialogTitle>
            <DialogContent>
                <TextField
                    error={Boolean(formErrors?.name)}
                    helperText={formErrors?.name}
                    autoFocus
                    margin="dense"
                    id="name"
                    label={formatMessage({id: 'name'})}
                    fullWidth
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setWorkingMap(workingMap?.editName(e.target.value))}
                    value={workingMap?.name()||''}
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
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setWorkingMap(workingMap?.editDescription(e.target.value))}
                    value={workingMap?.description()||''}
                />
                <CartographerAutocomplete
                    value={workingMap?.cartographersAllowedToEditMap()||[]}
                    label="cartography.cartographersAllowedToEditMap"
                    placeholder="cartography.addCartographer"
                    onChange={(cartographers: Cartographer[]) => {
                        setWorkingMap(workingMap?.editCartographersAllowedToEditMap(cartographers))
                    }}
                />
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={workingMap?.accessibleThroughLink()||false}
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                              setWorkingMap(workingMap?.editAccessibleThroughLink(event.target.checked));
                            }}
                            color="primary"
                        />
                    }
                    label={formatMessage({id: 'cartography.accessibleThroughLink'})}
                />
                {
                    map?.mapId() &&
                    <CopyToClipboard
                        text={getReadOnlyMapUrl()}
                        onCopy={() => setUrlCopied(true)}
                    >
                        <TextField
                            fullWidth
                            value={getReadOnlyMapUrl()}
                            label={formatMessage(
                                    {id: 'cartography.clickToCopyUrl'})}
                            InputProps={{
                                startAdornment: <InputAdornment position="start">
                                    {urlCopied ? <Done style={{color: green[500]}}/> : <FileCopy/>}
                                </InputAdornment>
                            }}
                        />
                    </CopyToClipboard>
                }
            </DialogContent>
            <DialogActions>
                <Button onClick={closeDialog} color="primary">
                    {formatMessage({id: 'cancel'})}
                </Button>
                <Button onClick={submitForm} color="primary">
                    {formatMessage({id: 'validate'})}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default CreateMapDialog;
