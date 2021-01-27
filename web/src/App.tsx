import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import history from './application/history';
import IntlProvider from './application/internationalization';
import {MapEdition} from './cartography/map';
import {CreateAccount, Login, AskForResetPassword, ResetPassword} from './identity/account';
import {ToastContainer} from "react-toastify";
import CategoryManagement from "./cartography/category/view/CategoryManagement";

function App() {
    return (
        <IntlProvider>
            <Router history={history}>
                <Switch>
                    <Route exact path="/categories" component={CategoryManagement}/>
                    <Route exact path="/maps" component={MapEdition}/>
                    <Route exact path="/maps/:mapId" component={MapEdition}/>
                    <Route exact path="/login" component={Login}/>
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
        </IntlProvider>
    );
}

export default App;
