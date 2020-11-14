import React, {ChangeEvent, FormEvent, useEffect, useState} from 'react';
import {useIntl} from "react-intl";
import {makeStyles} from '@material-ui/core/styles';
import {useHistory, useParams} from "react-router-dom";
import {isRenewalPasswordRequestValid, resetPassword} from "../account-service";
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

const ResetPassword: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();
    const params = useParams<{ token: string }>();

    const [password, setPassword] = useState<string>('');
    const [passwordConfirmed, setPasswordConfirmed] = useState<string>('');
    const [submissionFormFailed, setSubmissionFormFailed] = useState<boolean>(false);

    useEffect(() => {
        const checkIfRequestIsValid = async (): Promise<void> => {
            const isValid = await isRenewalPasswordRequestValid(params.token);
            if (!isValid) {
                history.push(`/maps`);
            }
        }

        checkIfRequestIsValid();
    }, [history, params.token]);

    const onSubmit = async () => {
        try {
            await resetPassword(password);
            history.push(`/login`);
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
                    name="password"
                    label={formatMessage({id: 'password'})}
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                    value={password}
                />
                <TextField
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    name="secondPassword"
                    label={formatMessage({id: 'secondPassword'})}
                    type="password"
                    id="secondPassword"
                    autoComplete="current-password"
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setPasswordConfirmed(e.target.value)}
                    value={passwordConfirmed}
                />
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    className={classes.submit}
                    onClick={onSubmit}
                >
                    {formatMessage({id: 'identity.buttonAskForNewPassword'})}
                </Button>

            </form>
        </IdentityPage>
    );
}

export default ResetPassword;

