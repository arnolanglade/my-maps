import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import history from './history';
import IntlProvider from './i18n';
import {MapEdition, MapAccessibleThroughLink, MapGallery} from '../cartography/map';
import {CreateAccount, Login, AskForResetPassword, ResetPassword} from '../identity/account';
import {MarkerCategoryList, CartographerList} from '../cartography/admin';
import {ToastContainer} from "react-toastify";
import AuthProvider from "./auth";
import MapWithoutAnyMarker from "../cartography/map/view/MapWithoutAnyMarker";

function App() {
    return (
        <IntlProvider>
            <AuthProvider>
                <Router history={history}>
                    <Switch>
                        <Route exact path="/admin/categories" component={MarkerCategoryList}/>
                        <Route exact path="/admin/cartographers" component={CartographerList}/>
                        <Route exact path="/maps" component={MapWithoutAnyMarker}/>
                        <Route exact path="/maps/:mapId" component={MapEdition}/>
                        <Route exact path="/maps/:mapId/through-link" component={MapAccessibleThroughLink}/>
                        <Route exact path="/maps/:mapId/gallery" component={MapGallery}/>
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
            </AuthProvider>
        </IntlProvider>
    );
}

export default App;
