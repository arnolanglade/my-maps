import React from "react";
import Dropzone, { IUploadParams } from 'react-dropzone-uploader';
import {useIntl} from "react-intl";
import {Button, DialogActions, DialogContent, DialogTitle} from "@material-ui/core";
import 'react-dropzone-uploader/dist/styles.css';
import {MobileDialog} from "../../../../common";

const DropzoneDialog: React.FC<{
    open: boolean,
    closeAddAssetsDialog: () => void
    getUploadParams: () => IUploadParams
}> = ({
    open,
    closeAddAssetsDialog,
    getUploadParams,
}) => {
    const {formatMessage} = useIntl();

    return (
        <MobileDialog
            open={open}
            fullWidth={true}
            maxWidth="lg"
            onClose={closeAddAssetsDialog}
            aria-labelledby="form-dialog-title"
        >
            <DialogTitle id="form-dialog-title">
                {formatMessage({id: 'cartography.addAssetsToGallery'})}
            </DialogTitle>
            <DialogContent>
                <Dropzone
                    maxFiles={100}
                    inputContent={formatMessage({id: 'cartography.dropzoneInput'})}
                    getUploadParams={getUploadParams}
                    accept="image/*"
                    styles={{dropzone: {minHeight: 350, height: '100%', overflow: 'auto'}}}
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={closeAddAssetsDialog} color="primary">
                    {formatMessage({id: 'close'})}
                </Button>
            </DialogActions>
        </MobileDialog>
    )
};

export default DropzoneDialog;