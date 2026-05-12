import { IonContent, IonList, IonItem, IonLabel, IonPage } from '@ionic/react';
import { useEffect, useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

type QuizRow = { documentoId: number; nombre: string; preguntas: number; aciertos: number };
type Profile = {
  usuario: { nombre: string; email: string; fechaRegistro: string };
  totalFlashcards: number;
  quizzes: QuizRow[];
};

export default function ProfilePage() {
  const { user } = useAuth();
  const [data, setData] = useState<Profile | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const res = await api.get(`/usuario/${user.id}/profile`);
      setData(res.data);
    };
    load();
  }, [user]);

  return (
    <IonPage>
      <HeaderBar title="Perfil" />
      <IonContent>
        {!data ? (
          <p className="text-center mt-6">Cargando…</p>
        ) : (
          <div className="profile">
            <div className="avatar">{data.usuario.nombre[0]?.toUpperCase()}</div>
            <h2>{data.usuario.nombre}</h2>
            <p>{data.usuario.email}</p>
            <p className="note">Miembro desde {new Date(data.usuario.fechaRegistro).toLocaleDateString()}</p>
            <div className="badge">{data.totalFlashcards} preguntas registradas</div>

            <h3>Actividad en Flashcards</h3>
            <IonList>
              {data.quizzes.length === 0 ? (
                <IonItem lines="none">Aún no has creado ninguna flashcard.</IonItem>
              ) : (
                data.quizzes.map((q) => (
                  <IonItem key={q.documentoId} lines="none">
                    <IonLabel>
                      <h2>{q.nombre}</h2>
                      <p>Puntaje: {q.aciertos}/{q.preguntas}</p>
                    </IonLabel>
                  </IonItem>
                ))
              )}
            </IonList>
          </div>
        )}
      </IonContent>
    </IonPage>
  );
}
