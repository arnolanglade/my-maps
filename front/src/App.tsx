import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import {createBrowserHistory} from 'history';
import Test from './application/internationalization';
import MapEdition from './cartography/MapEdition';
import CreateAccount from './identity/CreateAccount';
import Login from './identity/Login';
import ResetPassword from './identity/ResetPassword';
import {makeStyles} from "@material-ui/core/styles";

function App() {
    const history = createBrowserHistory();

    return (
        <Test>
            <Router history={history}>
                <Switch>
                    <Route exact path="/maps" component={MapEdition}/>
                    <Route exact path="/login" component={Login}/>
                    <Route exact path="/accounts/create" component={CreateAccount}/>
                    <Route exact path="/accounts/reset-password" component={ResetPassword}/>
                    <Route exact path="/" render={() => <Redirect to="/login"/>}/>
                </Switch>
            </Router>
        </Test>
    );
}

export default App;
