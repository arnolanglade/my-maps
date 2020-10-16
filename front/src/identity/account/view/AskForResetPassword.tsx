import React, {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {toast} from 'react-toastify';
import {useIntl} from "react-intl";
import {makeStyles} from '@material-ui/core/styles';
import {useHistory} from "react-router-dom";
import {askForResetPassword} from "../service/account-service";
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Alert from '@material-ui/lab/Alert';
import IdentityPage from "./layout/IdentityPage";

const useStyles = makeStyles((theme) => ({
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
}));

const AskForResetPassword: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();

    const [email, setEmail] = useState<string>('');
    const [submissionFormFailed, setSubmissionFormFailed] = useState<boolean>(false);

    const onSubmit = async () => {
        try {
            await askForResetPassword(email);
            history.push(`/login`);
            toast.success(formatMessage({id: 'identity.accountHaveBeenCreated'}));
        } catch (e) {
            setSubmissionFormFailed(true);
        }
    };

    return (
        <IdentityPage title={formatMessage({id: 'identity.createAccount'})}>
            <form
                className={classes.form}
                noValidate
                onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
            >
                {
                    submissionFormFailed &&
                    <Alert severity="error">{formatMessage({id: 'identity.formSubmissionError'})}</Alert>
                }
                <TextField
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    id="email"
                    label={formatMessage({id: 'email'})}
                    name="email"
                    autoComplete="email"
                    autoFocus
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                    value={email}
                />
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    className={classes.submit}
                    onClick={onSubmit}
                >
                    {formatMessage({id: 'identity.resetPassword'})}
                </Button>

            </form>
        </IdentityPage>
    );
}

export default AskForResetPassword;

