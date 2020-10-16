import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import {createBrowserHistory} from 'history';
import Test from './application/internationalization';
import MapEdition from './cartography/map/view/MapEdition';
import CreateAccount from './identity/account/view/CreateAccount';
import Login from './identity/account/view/Login';
import AskForResetPassword from './identity/account/view/AskForResetPassword';
import ResetPassword from './identity/account/view/ResetPassword';
import {ToastContainer} from "react-toastify";

function App() {
    const history = createBrowserHistory();

    return (
        <Test>
            <Router history={history}>
                <Switch>
                    <Route exact path="/login" component={Login}/>
                    <Route exact path="/maps" component={MapEdition}/>
                    <Route exact path="/accounts/create" component={CreateAccount}/>
                    <Route exact path="/accounts/reset-password/:token" component={ResetPassword}/>
                    <Route exact path="/accounts/ask-for-reset-password" component={AskForResetPassword}/>
                    <Route exact path="/" render={() => <Redirect to="/login"/>}/>
                </Switch>
            </Router>
            <ToastContainer
                position="bottom-right"
                pauseOnFocusLoss
            />
        </Test>
    );
}

export default App;
