import { useEffect, useRef, useState } from "react";
import { consultKnowledgeBase } from "./lib/search";

const introText = "Спроси меня про 44-ФЗ, 223-ФЗ, жалобу, аукцион или обеспечение заявки.";

const phaseCopy = {
  idle: {
    eyebrow: "Консультант",
    label: "Готов слушать",
    note: "Пишу ответ только из локальной базы.",
    lead: "Слушаю внимательно.",
  },
  thinking: {
    eyebrow: "Секунду",
    label: "Собираю ответ",
    note: "Сопоставляю запрос с законами и процедурами.",
    lead: "Сейчас посмотрю в базе.",
  },
  typing: {
    eyebrow: "Ответ",
    label: "Печатный набор",
    note: "Текст появляется по буквам, как будто его печатает человек.",
    lead: "Вот как я это вижу:",
  },
  result: {
    eyebrow: "Готово",
    label: "Нашёл совпадение",
    note: "Можно уточнить срок, этап или документ.",
    lead: "Коротко по делу:",
  },
  noMatch: {
    eyebrow: "Нужно точнее",
    label: "Сигнала мало",
    note: "Добавь номер закона или тип процедуры.",
    lead: "Пока не хватает деталей.",
  },
};

const avatarSources = {
  calm: "/avatars/calm.webp",
  laugh: "/avatars/laugh.webp",
  shades: "/avatars/shades.webp",
  stern: "/avatars/stern.webp",
  surprised: "/avatars/surprised.webp",
  pondering: "/avatars/pondering.webp",
  wink: "/avatars/wink.webp",
  heart: "/avatars/heart.webp",
  thumbs: "/avatars/thumbs.webp",
  smile: "/avatars/calm.webp",
};

function App() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [answer, setAnswer] = useState(introText);
  const [typedAnswer, setTypedAnswer] = useState(introText);
  const [phase, setPhase] = useState("idle");
  const [emotion, setEmotion] = useState("calm");
  const [isTyping, setIsTyping] = useState(false);
  const [badgeText, setBadgeText] = useState("База готова");
  const typewriterRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(
    () => () => {
      if (typewriterRef.current) {
        window.clearInterval(typewriterRef.current);
      }
      if (stageRef.current) {
        window.clearTimeout(stageRef.current);
      }
    },
    [],
  );

  const playTypewriter = (text, finalPhase, finalBadge, finalEmotion) => {
    if (typewriterRef.current) {
      window.clearInterval(typewriterRef.current);
    }

    setIsTyping(true);
    setTypedAnswer("");

    let index = 0;
    const speed = Math.max(12, Math.min(20, Math.round(1400 / Math.max(text.length, 1))));

    typewriterRef.current = window.setInterval(() => {
      index += 1;
      setTypedAnswer(text.slice(0, index));

      if (index >= text.length) {
        window.clearInterval(typewriterRef.current);
        typewriterRef.current = null;
        setIsTyping(false);
        setPhase(finalPhase);
        setBadgeText(finalBadge);
        setEmotion(finalEmotion);
      }
    }, speed);
  };

  const runConsultation = (nextQuery) => {
    const cleanQuery = nextQuery.trim();

    if (!cleanQuery) {
      setPhase("noMatch");
      setEmotion("stern");
      setIsTyping(false);
      setBadgeText("Введите вопрос");
      setAnswer("Сформулируй запрос точнее: укажи закон, процедуру или риск.");
      setTypedAnswer("Сформулируй запрос точнее: укажи закон, процедуру или риск.");
      setSubmittedQuery("");
      return;
    }

    if (typewriterRef.current) {
      window.clearInterval(typewriterRef.current);
      typewriterRef.current = null;
    }

    if (stageRef.current) {
      window.clearTimeout(stageRef.current);
      stageRef.current = null;
    }

    const consultation = consultKnowledgeBase(cleanQuery);
    const hasMatch = consultation.results.length > 0;

    setSubmittedQuery(cleanQuery);
    setAnswer(consultation.answer);
    setPhase("thinking");
    setEmotion("pondering");
    setBadgeText("Ищу совпадения");

    stageRef.current = window.setTimeout(() => {
      setPhase(hasMatch ? "typing" : "noMatch");
      setEmotion(hasMatch ? consultation.mood : "stern");
      setBadgeText(hasMatch ? consultation.summary : "Нужна уточняющая формулировка");
      playTypewriter(
        consultation.answer,
        hasMatch ? "result" : "noMatch",
        hasMatch ? "Ответ завершён" : "Требуется уточнение",
        hasMatch ? consultation.mood : "stern",
      );
    }, 260);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    runConsultation(query);
  };

  const currentState = phaseCopy[phase] || phaseCopy.idle;
  const currentAvatar = avatarSources[emotion] || avatarSources.calm;
  const hasQuery = submittedQuery.length > 0;
  const currentLead = currentState.lead || "Сейчас отвечу.";

  return (
    <div className="page-shell">
      <div className="page-noise" aria-hidden="true" />

      <main className="one-screen">
        <section className="hero-stage">
          <div className="stage-layout">
            <section className={`avatar-card avatar-card--${phase}`}>
              <div className="avatar-stage-wrap">
                <div className={`avatar-stage avatar-stage--${emotion}`}>
                  <img
                    className="avatar-stage__image"
                    src={currentAvatar}
                    alt=""
                    aria-hidden="true"
                    draggable="false"
                  />
                  <div className="avatar-shine" aria-hidden="true" />
                </div>
              </div>

              <div className="avatar-meta">
                <span className="avatar-meta__eyebrow">{currentState.eyebrow}</span>
                <span className="avatar-meta__label">{currentState.label}</span>
              </div>
            </section>

            <aside className="speech-bubble">
              <div className="speech-bubble__head">
                <span className="speech-bubble__title">Разговор</span>
                <span className={`speech-bubble__badge speech-bubble__badge--${phase}`}>
                  {badgeText}
                </span>
              </div>

              <div className="speech-bubble__body" aria-live="polite">
                <p className="speech-bubble__lead">{currentLead}</p>
                <p>
                  {phase === "idle" ? answer : typedAnswer}
                  <span className={`cursor ${isTyping ? "cursor--active" : ""}`}>|</span>
                </p>
              </div>

              {hasQuery ? (
                <div className="speech-bubble__query">
                  <span>Запрос</span>
                  <strong>{submittedQuery}</strong>
                </div>
              ) : null}
            </aside>
          </div>
        </section>

        <section className="input-bar">
          <form className="query-form" onSubmit={handleSubmit}>
            <label className="query-form__label" htmlFor="consultation-query">
              Вопрос
            </label>
            <textarea
              id="consultation-query"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Например: что выбрать между 44-ФЗ и 223-ФЗ для закупки?"
              rows={3}
            />
            <button type="submit" className="primary-button">
              Разобрать запрос
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
