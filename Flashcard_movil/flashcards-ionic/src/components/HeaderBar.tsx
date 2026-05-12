import { IonButton, IonHeader, IonTitle, IonToolbar, IonButtons, IonIcon } from '@ionic/react';
import { logOutOutline } from 'ionicons/icons';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function HeaderBar({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const [confirm, setConfirm] = useState(false);

  return (
    <>
      <IonHeader translucent>
        <IonToolbar color="primary">
          <IonTitle>{user?.nombre || 'Usuario'} · {title}</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={() => setConfirm(true)}>
              <IonIcon icon={logOutOutline} slot="start" />
              Cerrar sesión
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>
      {confirm && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3>Cerrar sesión</h3>
            <p>¿Desea cerrar sesión?</p>
            <div className="modal-actions">
              <button onClick={() => setConfirm(false)} className="ghost">Cancelar</button>
              <button onClick={() => { setConfirm(false); logout(); }} className="primary">Cerrar sesión</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
