import { IonButton, IonContent, IonInput, IonItem, IonList, IonPage, IonText } from '@ionic/react';
import { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const submit = async () => {
    try {
      setLoading(true);
      await register(nombre, email, password);
      setSuccess('Usuario creado. Ahora inicia sesión.');
      setTimeout(() => history.replace('/login'), 1500);
    } catch (e: any) {
      setError(e?.response?.data?.message || 'No se pudo registrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent className="login-page" fullscreen>
        <div className="card">
          <h1>Crear cuenta</h1>
          <IonList lines="none">
            <IonItem>
              <IonInput label="Nombre" labelPlacement="stacked" value={nombre} onIonChange={(e)=>setNombre(e.detail.value||'')} />
            </IonItem>
            <IonItem>
              <IonInput label="Correo" labelPlacement="stacked" type="email" value={email} onIonChange={(e)=>setEmail(e.detail.value||'')} />
            </IonItem>
            <IonItem>
              <IonInput label="Contraseña" labelPlacement="stacked" type="password" value={password} onIonChange={(e)=>setPassword(e.detail.value||'')} />
            </IonItem>
          </IonList>
          {error && <IonText color="danger">{error}</IonText>}
          {success && <IonText color="success">{success}</IonText>}
          <IonButton expand="block" onClick={submit} disabled={loading}>{loading ? 'Guardando…' : 'Registrarme'}</IonButton>
          <IonButton fill="clear" onClick={() => history.push('/login')}>¿Ya tienes cuenta? Inicia sesión</IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}
