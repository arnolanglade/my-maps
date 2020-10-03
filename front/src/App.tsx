import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import {createBrowserHistory} from 'history';
import MapEdition from './cartography/MapEdition';
import CreateAccount from './identity/CreateAccount';
import Login from './identity/Login';
import ResetPassword from './identity/ResetPassword';

function App() {
    const history = createBrowserHistory();

    return (
        <div className="App">
            <Router history={history}>
                <Switch>
                    <Route exact path="/maps" component={MapEdition}/>
                    <Route exact path="/login" component={Login}/>
                    <Route exact path="/accounts/create" component={CreateAccount}/>
                    <Route exact path="/accounts/reset-password" component={ResetPassword}/>
                    <Route exact path="/" render={() => <Redirect to="/maps" />}/>
                </Switch>
            </Router>
        </div>
    );
}

export default App;
