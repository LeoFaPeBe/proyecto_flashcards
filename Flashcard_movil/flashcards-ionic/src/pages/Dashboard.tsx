import { IonContent, IonPage, IonSearchbar, IonSelect, IonSelectOption, IonList, IonItem, IonLabel, IonButton } from '@ionic/react';
import { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import api from '../api/client';
import HeaderBar from '../components/HeaderBar';
import { useAuth } from '../context/AuthContext';

type Item = {
  documentoId: number;
  materia: string;
  tipo: 'Quiz';
  cantidadPreguntas: number;
  tiempoPorPregunta: number;
  fecha?: string;
  creadorNombre?: string;
  isOwner?: boolean;
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [items, setItems] = useState<Item[]>([]);
  const [q, setQ] = useState('');
  const [order, setOrder] = useState<'desc' | 'asc'>('desc');
  const [loading, setLoading] = useState(false);
  const history = useHistory();

  const load = async () => {
    if (!user) return;
    setLoading(true);
    try {
      if (q.trim()) {
        const res = await api.get(`/quiz/search?q=${encodeURIComponent(q.trim())}&usuarioId=${user.id}`);
        setItems(res.data || []);
      } else {
        const res = await api.get(`/quiz/by-user?usuarioId=${user.id}`);
        setItems(res.data || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [q, order]);

  const ordered = [...items].sort((a, b) => {
    const va = a.fecha ? new Date(a.fecha).getTime() : a.documentoId;
    const vb = b.fecha ? new Date(b.fecha).getTime() : b.documentoId;
    return order === 'desc' ? vb - va : va - vb;
  });

  return (
    <IonPage>
      <HeaderBar title="Inicio" />
      <IonContent>
        <div className="dashboard">
          <IonSearchbar value={q} placeholder="Buscar materia…" onIonInput={(e) => setQ(e.detail.value || '')} />
          <IonSelect label="Orden" value={order} onIonChange={(e) => setOrder(e.detail.value)}>
            <IonSelectOption value="desc">Más recientes</IonSelectOption>
            <IonSelectOption value="asc">Más antiguos</IonSelectOption>
          </IonSelect>
          {loading ? (
            <p>Cargando…</p>
          ) : ordered.length === 0 ? (
            <div className="empty">
              <p>Aún no tienes flashcards creadas.</p>
              <IonButton onClick={() => history.push('/app/create')}>Crear nueva</IonButton>
            </div>
          ) : (
            <IonList>
              {ordered.map((it) => (
                <IonItem key={it.documentoId} lines="none" className="card-item">
                  <IonLabel>
                    <h2>{it.materia}</h2>
                    <p>Preguntas: {it.cantidadPreguntas} · Tiempo: {it.tiempoPorPregunta}s</p>
                    {q.trim() && <p className="creator">Creado por: {it.creadorNombre || '—'}</p>}
                    <div className="actions">
                      <IonButton size="small" color="warning" onClick={() => history.push(`/play/${it.documentoId}`)}>Jugar</IonButton>
                      {it.isOwner !== false && (
                        <>
                          <IonButton size="small" color="medium" onClick={() => history.push(`/app/create?id=${it.documentoId}`)}>Editar</IonButton>
                          <IonButton size="small" color="danger" onClick={async () => {
                            await api.delete(`/quiz/${it.documentoId}?usuarioId=${user?.id}`);
                            load();
                          }}>Eliminar</IonButton>
                        </>
                      )}
                    </div>
                  </IonLabel>
                </IonItem>
              ))}
            </IonList>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}
