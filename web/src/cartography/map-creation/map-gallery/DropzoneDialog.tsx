import React from "react";
import Dropzone, { IUploadParams } from 'react-dropzone-uploader';
import {useIntl} from "react-intl";
import {Button, Dialog, DialogActions, DialogContent, DialogTitle} from "@material-ui/core";
import 'react-dropzone-uploader/dist/styles.css';

const DropzoneDialog: React.FC<{
    open: boolean,
    closeAddMediaDialog: () => void
    getUploadParams: () => IUploadParams
}> = ({
    open,
    closeAddMediaDialog,
    getUploadParams,
}) => {
    const {formatMessage} = useIntl();

    return (
        <Dialog
            open={open}
            fullWidth={true}
            maxWidth="lg"
            onClose={closeAddMediaDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">
                {formatMessage({id: 'cartography.addMediaToGallery'})}
            </DialogTitle>
            <DialogContent>
                <Dropzone
                    inputContent={formatMessage({id: 'cartography.dropzoneInput'})}
                    getUploadParams={getUploadParams}
                    accept="image/*"
                    styles={{dropzone: {minHeight: 350, overflow: 'auto'}}}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={closeAddMediaDialog} color="primary">
                    {formatMessage({id: 'close'})}
                </Button>
            </DialogActions>
        </Dialog>
    )
};

export default DropzoneDialog;