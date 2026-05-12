import {
  IonContent,
  IonPage,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import DashboardPage from './pages/Dashboard';
import QuizFormPage from './pages/QuizForm';
import QuizPlayPage from './pages/QuizPlay';
import ProfilePage from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import { homeOutline, addCircleOutline, personCircleOutline } from 'ionicons/icons';
import { createBrowserHistory } from 'history';

const history = createBrowserHistory();

function TabsLayout() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Route path="/app/home" component={DashboardPage} exact />
        <Route path="/app/create" component={QuizFormPage} exact />
        <Route path="/app/profile" component={ProfilePage} exact />
        <Route exact path="/app">
          <Redirect to="/app/home" />
        </Route>
      </IonRouterOutlet>
      <IonTabBar slot="bottom">
        <IonTabButton tab="home" href="/app/home">
          <IonIcon icon={homeOutline} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>
        <IonTabButton tab="create" href="/app/create">
          <IonIcon icon={addCircleOutline} />
          <IonLabel>Agregar</IonLabel>
        </IonTabButton>
        <IonTabButton tab="profile" href="/app/profile">
          <IonIcon icon={personCircleOutline} />
          <IonLabel>Perfil</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}

function AppRoutes() {
  const { token } = useAuth();
  return (
    <IonReactRouter history={history}>
      <IonRouterOutlet>
        <Route path="/login" component={LoginPage} exact />
        <Route path="/register" component={RegisterPage} exact />
        <ProtectedRoute path="/app" component={TabsLayout} />
        <ProtectedRoute path="/play/:documentoId" component={QuizPlayPage} exact />
        <Route exact path="/">
          <Redirect to={token ? '/app/home' : '/login'} />
        </Route>
        <Route path="*">
          <Redirect to={token ? '/app/home' : '/login'} />
        </Route>
      </IonRouterOutlet>
    </IonReactRouter>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <IonPage>
        <IonContent fullscreen>
          <AppRoutes />
        </IonContent>
      </IonPage>
    </AuthProvider>
  );
}
