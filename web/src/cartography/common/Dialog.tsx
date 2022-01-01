import React from "react"
import {Dialog} from "@material-ui/core";
import {useIsMobileDevice} from "./useMediaQuery";
import {DialogProps} from "@material-ui/core/Dialog/Dialog";

export const MobileDialog = (props: DialogProps) => {
    const isMobileDevice = useIsMobileDevice();

    return <Dialog fullScreen={isMobileDevice} {...props} />
}



















