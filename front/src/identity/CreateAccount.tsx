import React, {ChangeEvent, FormEvent, useState} from 'react';
import {makeStyles} from '@material-ui/core/styles';
import {useIntl} from "react-intl";
import {useHistory} from "react-router-dom";
import {createNewAccount} from "./service/account";
import Avatar from '@material-ui/core/Avatar';
import Button from '@material-ui/core/Button';
import CssBaseline from '@material-ui/core/CssBaseline';
import TextField from '@material-ui/core/TextField';
import Paper from '@material-ui/core/Paper';
import Grid from '@material-ui/core/Grid';
import LockOutlinedIcon from '@material-ui/icons/LockOutlined';
import Typography from '@material-ui/core/Typography';
import Alert from "@material-ui/lab/Alert";

const useStyles = makeStyles((theme) => ({
    root: {
        height: '100vh',
    },
    image: {
        backgroundImage: 'url(https://source.unsplash.com/random)',
        backgroundRepeat: 'no-repeat',
        backgroundColor:
            theme.palette.type === 'light' ? theme.palette.grey[50] : theme.palette.grey[900],
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    },
    paper: {
        margin: theme.spacing(8, 4),
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    avatar: {
        margin: theme.spacing(1),
        backgroundColor: theme.palette.secondary.main,
    },
    form: {
        width: '100%', // Fix IE 11 issue.
        marginTop: theme.spacing(1),
    },
    submit: {
        margin: theme.spacing(3, 0, 2),
    },
}));

const CreateAccount: React.FC = () => {
    const classes = useStyles();
    const {formatMessage} = useIntl();
    const history = useHistory();

    const [username, setUsername] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [email, setEmail] = useState<string>('');
    const [submissionFormFailed, setSubmissionFormFailed] = useState<boolean>(false);

    const onSubmit = async () => {
        try {
            await createNewAccount(username, password, email);
            history.push(`/login`);
        } catch (e) {
            setSubmissionFormFailed(true);
        }
    };

    return (
        <Grid container component="main" className={classes.root}>
            <CssBaseline/>
            <Grid item xs={false} sm={4} md={7} className={classes.image}/>
            <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square>
                <div className={classes.paper}>
                    <Avatar className={classes.avatar}>
                        <LockOutlinedIcon/>
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        {formatMessage({id: 'identity.createAccount'})}
                    </Typography>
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
                            id="email"
                            label={formatMessage({id: 'email'})}
                            name="email"
                            autoComplete="email"
                            autoFocus
                            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                            value={email}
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
                        <TextField
                            variant="outlined"
                            margin="normal"
                            required
                            fullWidth
                            name="password-confirm"
                            label={formatMessage({id: 'password-confirm'})}
                            type="password"
                            id="password-confirm"
                            autoComplete="current-password"
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            className={classes.submit}
                            onClick={onSubmit}
                        >
                            {formatMessage({id: 'identity.createAccount'})}
                        </Button>
                    </form>
                </div>
            </Grid>
        </Grid>
    );
}

export default CreateAccount;

