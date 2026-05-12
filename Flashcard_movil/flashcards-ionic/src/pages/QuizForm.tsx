import { IonButton, IonContent, IonInput, IonItem, IonLabel, IonList, IonPage, IonTextarea } from '@ionic/react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import HeaderBar from '../components/HeaderBar';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

type Preg = { enunciado: string; opciones: Record<'A'|'B'|'C'|'D', string>; correcta: 'A'|'B'|'C'|'D' };

export default function QuizFormPage() {
  const { user } = useAuth();
  const search = new URLSearchParams(useLocation().search);
  const editId = search.get('id');
  const [materia, setMateria] = useState('');
  const [tiempo, setTiempo] = useState(30);
  const [preguntas, setPreguntas] = useState<Preg[]>([defaultPregunta()]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  function defaultPregunta(): Preg {
    return { enunciado: '', opciones: { A: '', B: '', C: '', D: '' }, correcta: 'A' };
  }

  useEffect(() => {
    const load = async () => {
      if (!editId || !user) return;
      const res = await api.get(`/quiz/${editId}?usuarioId=${user.id}`);
      setMateria(res.data.materia);
      setTiempo(res.data.tiempoPorPregunta);
      setPreguntas(res.data.preguntas.map((p: any) => ({ enunciado: p.enunciado, opciones: p.opciones, correcta: p.correcta })));
    };
    load();
  }, [editId, user]);

  const addPregunta = () => setPreguntas((prev) => [...prev, defaultPregunta()]);

  const save = async () => {
    if (!user) return;
    setLoading(true);
    setMsg(null);
    const payload = {
      usuarioId: user.id,
      materia,
      tipo: 'Quiz',
      cantidadPreguntas: preguntas.length,
      tiempoPorPregunta: tiempo,
      preguntas,
    };
    try {
      if (editId) {
        await api.put('/quiz', { ...payload, documentoId: Number(editId) });
        setMsg('Actualizado con éxito');
      } else {
        await api.post('/quiz', payload);
        setMsg('Creado con éxito');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <HeaderBar title={editId ? 'Editar Quiz' : 'Crear Quiz'} />
      <IonContent>
        <IonList lines="none">
          <IonItem>
            <IonInput label="Materia" labelPlacement="stacked" value={materia} onIonChange={(e)=>setMateria(e.detail.value||'')} />
          </IonItem>
          <IonItem>
            <IonInput label="Tiempo por pregunta (segundos)" type="number" value={tiempo} onIonChange={(e)=>setTiempo(Number(e.detail.value||30))} />
          </IonItem>
        </IonList>
        {preguntas.map((p, idx) => (
          <div key={idx} className="question-card">
            <IonLabel>Pregunta {idx + 1}</IonLabel>
            <IonTextarea value={p.enunciado} onIonChange={(e)=>updatePregunta(idx, { enunciado: e.detail.value||'' })} placeholder="Enunciado" />
            {(['A','B','C','D'] as const).map((opt) => (
              <IonItem key={opt}>
                <IonInput label={`Opción ${opt}`} value={p.opciones[opt]} onIonChange={(e)=>updatePregunta(idx, { opciones: { ...p.opciones, [opt]: e.detail.value||'' } })} />
                <label className="radio">
                  <input type="radio" name={`correcta-${idx}`} checked={p.correcta===opt} onChange={()=>updatePregunta(idx, { correcta: opt })} />
                  Correcta
                </label>
              </IonItem>
            ))}
          </div>
        ))}
        <div className="form-actions">
          <IonButton onClick={addPregunta} fill="outline">Agregar pregunta</IonButton>
          <IonButton onClick={save} disabled={loading}>{loading ? 'Guardando…' : 'Guardar'}</IonButton>
        </div>
        {msg && <p className="success">{msg}</p>}
      </IonContent>
    </IonPage>
  );

  function updatePregunta(index: number, partial: Partial<Preg> & { opciones?: Preg['opciones'] }) {
    setPreguntas((prev) => prev.map((p, i) => {
      if (i !== index) return p;
      return {
        ...p,
        ...partial,
        opciones: partial.opciones ? { ...partial.opciones } : p.opciones,
      };
    }));
  }
}
