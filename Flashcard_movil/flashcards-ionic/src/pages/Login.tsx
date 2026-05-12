import { IonButton, IonContent, IonInput, IonItem, IonList, IonPage, IonText } from '@ionic/react';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const submit = async () => {
    try {
      setLoading(true);
      await login(email, password);
      history.replace('/app/home');
    } catch (e: any) {
      setError(e?.response?.data?.message || 'No se pudo iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-page" fullscreen>
        <div className="card">
          <h1>Iniciar sesión</h1>
          <IonList lines="none">
            <IonItem>
              <IonInput
                label="Correo"
                labelPlacement="stacked"
                type="email"
                placeholder="example@prueba.com"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value || '')}
              />
            </IonItem>
            <IonItem>
              <IonInput
                label="Contraseña"
                labelPlacement="stacked"
                type="password"
                value={password}
                onIonChange={(e) => setPassword(e.detail.value || '')}
              />
            </IonItem>
          </IonList>
          {error && <IonText color="danger">{error}</IonText>}
          <IonButton expand="block" onClick={submit} disabled={loading}>
            {loading ? 'Ingresando…' : 'Iniciar sesión'}
          </IonButton>
          <IonButton fill="clear" onClick={() => history.push('/register')}>¿No tienes cuenta? Regístrate</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}
