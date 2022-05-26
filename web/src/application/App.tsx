import React from 'react';
import {Router, Switch, Route, Redirect} from 'react-router-dom';
import history from './history';
import IntlProvider from './i18n';
import {MapBoard, MapAccessibleThroughLink, MapGallery, LandingPage} from '../cartography/map-board';
import {CreateAccount, Login, AskForResetPassword, ResetPassword} from '../identity';
import {MarkerCategoryList, CartographerList} from '../cartography/admin';
import {ToastContainer} from "react-toastify";
import AuthProvider from "./auth";
import {InteractiveMapProvider} from "../cartography/map-board/view/component/map/InteractiveMapContext";

function App() {
    return (
        <IntlProvider>
            <AuthProvider>
                <Router history={history}>
                    <Switch>
                        <Route exact path="/admin/categories" component={MarkerCategoryList}/>
                        <Route exact path="/admin/cartographers" component={CartographerList}/>
                        <Route exact path="/maps">
                            <InteractiveMapProvider>
                                <LandingPage/>
                            </InteractiveMapProvider>
                        </Route>
                        <Route exact path="/maps/:mapId">
                            <InteractiveMapProvider>
                                <MapBoard/>
                            </InteractiveMapProvider>
                        </Route>
                        <Route exact path="/maps/:mapId/through-link">
                            <InteractiveMapProvider>
                                <MapAccessibleThroughLink/>
                            </InteractiveMapProvider>
                        </Route>
                        <Route exact path="/maps/:mapId/gallery" component={MapGallery}/>
                        <Route exact path="/login" component={Login}/>
                        <Route exact path="/accounts/create" component={CreateAccount}/>
                        <Route exact path="/accounts/reset-password/:token" component={ResetPassword}/>
                        <Route exact path="/accounts/ask-for-reset-password" component={AskForResetPassword}/>
                        <Route exact path="*" render={() => <Redirect to="/maps"/>}/>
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
