import { IonButton, IonContent, IonPage } from '@ionic/react';
import { useEffect, useMemo, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

type Card = { id: number; pregunta: string; respuesta: 'A'|'B'|'C'|'D'; opciones: Record<'A'|'B'|'C'|'D', string> };

export default function QuizPlayPage() {
  const { documentoId } = useParams<{ documentoId: string }>();
  const history = useHistory();
  const { user } = useAuth();
  const [cards, setCards] = useState<Card[]>([]);
  const [idx, setIdx] = useState(0);
  const [tiempo, setTiempo] = useState(30);
  const [left, setLeft] = useState(30);
  const [selected, setSelected] = useState<'A'|'B'|'C'|'D'|null>(null);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState<Array<'pending'|'correct'|'wrong'>>([]);

  useEffect(() => {
    const load = async () => {
      if (!documentoId || !user) return;
      const detail = await api.get(`/quiz/${documentoId}?usuarioId=${user.id}`);
      setTiempo(detail.data.tiempoPorPregunta);
      const listRes = await api.get(`/flashcards?documentoId=${documentoId}`);
      const parsed = listRes.data.map((f: any) => ({ id: f.id, pregunta: f.pregunta, respuesta: f.respuesta, opciones: JSON.parse(f.tema || '{}') }));
      setCards(parsed);
      setResults(new Array(parsed.length).fill('pending'));
      setLeft(detail.data.tiempoPorPregunta);
    };
    load();
  }, [documentoId, user]);

  useEffect(() => {
    const timer = setInterval(() => setLeft((prev) => Math.max(0, prev - 1)), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => { setLeft(tiempo); setSelected(null); setRevealed(false); }, [idx, tiempo]);

  useEffect(() => { if (left === 0 && !revealed) handleSubmit(); }, [left]);

  const current = useMemo(() => cards[idx], [cards, idx]);

  const handleSubmit = async () => {
    if (!current || !user) return;
    const acierto = selected === current.respuesta;
    setResults((prev) => prev.map((val, i) => (i === idx ? (acierto ? 'correct' : 'wrong') : val)));
    setRevealed(true);
    try {
      await api.post('/progreso', { usuarioId: user.id, flashcardId: current.id, acierto });
    } catch {}
  };

  const next = () => {
    if (idx + 1 < cards.length) setIdx((prev) => prev + 1);
    else history.replace('/app/home');
  };

  if (!current) {
    return (
      <IonPage>
        <IonContent className="quiz-page" fullscreen>
          <p className="text-center mt-6">Cargando…</p>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent className="quiz-page" fullscreen>
        <div className="quiz-header">
          <h2>Flash-Card</h2>
          <span>{Math.floor(left/60)}:{(left%60).toString().padStart(2,'0')}</span>
        </div>
        <div className="quiz-progress">
          {cards.map((_, i) => (
            <div key={i} className={`circle ${i===idx ? 'active' : ''} ${results[i]}`}>{i+1}</div>
          ))}
        </div>
        <div className="quiz-body">
          <p className="question">{current.pregunta}</p>
          <div className="options">
            {(['A','B','C','D'] as const).map((opt) => {
              const isSelected = selected === opt;
              const isCorrect = current.respuesta === opt;
              let cls = 'option';
              if (isSelected) cls += ' selected';
              if (revealed && isCorrect) cls += ' correct';
              if (revealed && isSelected && !isCorrect) cls += ' wrong';
              return (
                <button key={opt} className={cls} disabled={revealed} onClick={() => setSelected(opt)}>
                  <strong>{opt}.</strong> {current.opciones[opt]}
                </button>
              );
            })}
          </div>
          {!revealed ? (
            <IonButton expand="block" color="warning" disabled={!selected} onClick={handleSubmit}>Enviar</IonButton>
          ) : (
            <IonButton expand="block" color="warning" onClick={next}>{idx + 1 === cards.length ? 'Finalizar' : 'Siguiente'}</IonButton>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
}
