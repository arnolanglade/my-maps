import React, {ChangeEvent, FormEvent, useContext, useState} from 'react';
import {toast} from 'react-toastify';
import {useIntl} from "react-intl";
import {useHistory} from 'react-router-dom';
import {makeStyles} from '@material-ui/core/styles';
import {login} from '../account-service';
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Grid from '@material-ui/core/Grid';
import {Link} from "react-router-dom";
import IdentityPage from "./layout/IdentityPage";
import {AuthContext} from "../../../application/auth";

const useStyles = makeStyles((theme) => ({
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
}));

const Login: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();
    const authContext = useContext(AuthContext);

    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');

    const onSubmit = async () => {
        try {
            await login(username, password);
            authContext.login();
            history.push(`/maps`);
        } catch (e) {
            toast.error(formatMessage({id: 'identity.loginError'}));
        }
    };

    return (
        <IdentityPage title={formatMessage({id: 'login'})}>
            <form
                className={classes.form}
                noValidate
                onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}
            >
                <TextField
                    variant="outlined"
                    margin="normal"
                    required
                    fullWidth
                    id="username"
                    label={formatMessage({id: 'username'})}
                    name="username"
                    autoComplete="username"
                    autoFocus
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)}
                    value={username}
                />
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
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="primary"
                    className={classes.submit}
                    onClick={onSubmit}
                >
                    {formatMessage({id: 'identity.buttonLogin'})}
                </Button>
                <Grid container>
                    <Grid item xs>
                        <Link to={'/accounts/ask-for-reset-password'}>
                            {formatMessage({id: 'identity.forgotPassword'})}
                        </Link>
                    </Grid>
                    <Grid item>
                        <Link to={'/accounts/create'}>
                            {formatMessage({id: 'identity.noAccountYet'})}
                        </Link>
                    </Grid>
                </Grid>
            </form>
        </IdentityPage>
    );
}

export default Login;

