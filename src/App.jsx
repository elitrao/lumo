import { Headset } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

const currencies = ["€", "£", "$"];

const steps = [
  {
    title: "Выбираем нужное",
    text: "Оплачивать услуги, писать близким или записываться к врачу — начинаем с задачи, которая важна сегодня.",
  },
  {
    title: "Разбираем по шагам",
    text: "Каждое действие показано простым языком, без перегрузки терминами и страха что-то сломать.",
  },
  {
    title: "Закрепляем уверенность",
    text: "Человек повторяет сценарий самостоятельно, а близкий подключается только тогда, когда это действительно нужно.",
  },
];

const planImages = [
  "/assets/pricing-calm.png",
  "/assets/pricing-family.png",
  "/assets/pricing-care.png",
];

const plans = [
  {
    name: "Спокойствие",
    price: 12,
    description: "Для одного близкого и первых регулярных обращений.",
    features: ["1 удалённая задача в месяц", "Первичная диагностика", "Единый оператор и отчёт"],
  },
  {
    name: "Семья",
    price: 25,
    description: "Для поддержки двух или трёх родственников.",
    features: ["3 удалённые задачи в месяц", "Приоритетная обработка", "Координация локального мастера"],
    featured: true,
  },
  {
    name: "Забота",
    price: 45,
    description: "Для тех, кто хочет полностью делегировать цифровые вопросы.",
    features: ["6 удалённых задач в месяц", "Персональный оператор", "Скидка на дополнительные обращения"],
  },
];

const englishPlans = [
  {
    name: "Calm",
    description: "For one loved one and a few regular requests.",
    features: ["1 remote support request / month", "Initial device check", "A dedicated operator and summary"],
  },
  {
    name: "Family",
    description: "Support for two or three family members.",
    features: ["3 remote support requests / month", "Priority response", "Coordination with a local technician"],
  },
  {
    name: "Care",
    description: "For families who want to delegate digital tasks.",
    features: ["6 remote support requests / month", "A personal operator", "Discounts on additional requests"],
  },
];

function Flag({ language }) {
  if (language === "ru") {
    return (
      <svg className="language-flag" viewBox="0 0 24 16" aria-hidden="true">
        <rect width="24" height="16" rx="2.5" fill="#fff" />
        <path d="M0 5.34h24v5.32H0z" fill="#2675d8" />
        <path d="M0 10.66h24V16H0z" fill="#ed4451" />
      </svg>
    );
  }

  return (
    <svg className="language-flag" viewBox="0 0 24 16" aria-hidden="true">
      <rect width="24" height="16" rx="2.5" fill="#17427e" />
      <path d="m0 0 24 16M24 0 0 16" stroke="#fff" strokeWidth="4" />
      <path d="m0 0 24 16M24 0 0 16" stroke="#e54858" strokeWidth="1.7" />
      <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="5" />
      <path d="M12 0v16M0 8h24" stroke="#e54858" strokeWidth="2.4" />
    </svg>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.style.setProperty("--reveal-delay", `${delay}ms`);
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.14 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}

function CurrencyPrice({ value }) {
  const [currencyIndex, setCurrencyIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrencyIndex((current) => (current + 1) % currencies.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="currency-price" aria-label={`${currencies[currencyIndex]}${value.toFixed(2)}`}>
      <span key={currencyIndex} className="price-currency" aria-hidden="true">
        {currencies[currencyIndex]}
      </span>
      <span className="price-value">{value.toFixed(2)}</span>
    </span>
  );
}

export function App() {
  const [isCompactHeader, setIsCompactHeader] = useState(false);
  const [activeHelpStep, setActiveHelpStep] = useState(0);
  const [language, setLanguage] = useState("ru");
  const isEnglish = language === "en";
  const heroRef = useRef(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = "Lumo | General";
  }, [language]);

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        setIsCompactHeader((wasCompact) => wasCompact ? scrollY > 56 : scrollY > 112);
        frame = 0;
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    const image = hero?.querySelector(".hero-media img");
    const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hero || !image || !hasFinePointer || prefersReducedMotion) return;

    let frame = 0;
    let offsetX = 0;
    let offsetY = 0;
    const applyOffset = () => {
      image.style.setProperty("--hero-offset-x", `${offsetX.toFixed(2)}px`);
      image.style.setProperty("--hero-offset-y", `${offsetY.toFixed(2)}px`);
      frame = 0;
    };
    const handlePointerMove = (event) => {
      const bounds = hero.getBoundingClientRect();
      offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 7;
      offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 5;
      if (!frame) frame = window.requestAnimationFrame(applyOffset);
    };
    const resetOffset = () => {
      offsetX = 0;
      offsetY = 0;
      if (!frame) frame = window.requestAnimationFrame(applyOffset);
    };

    hero.addEventListener("pointermove", handlePointerMove, { passive: true });
    hero.addEventListener("pointerleave", resetOffset);
    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", resetOffset);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="site-shell" id="top">
      <header className={`site-header${isCompactHeader ? " is-compact" : ""}`}>
        <div className="header-pill">
          <a className="brand-logo" href="#top" aria-label={isEnglish ? "Lumo — home" : "Lumo — на главную"}>
            <img className="brand-logo-mark" src="/assets/lumo-symbol.svg" alt="" aria-hidden="true" />
            <img className="brand-logo-wordmark" src="/assets/lumo-wordmark-black.svg" alt="" aria-hidden="true" />
          </a>
          <nav className="main-nav" aria-label={isEnglish ? "Main navigation" : "Основная навигация"}>
            <a href="#top">{isEnglish ? "Home" : "Главная"}</a>
            <a href="#pricing">{isEnglish ? "Plans" : "Тарифы"}</a>
            <a href="#app">{isEnglish ? "How it works" : "Как это работает"}</a>
          </nav>
          <div className="language-switch">
            <button
              type="button"
              className="is-active"
              aria-label={isEnglish ? "Switch to Russian" : "Switch to English"}
              onClick={() => setLanguage(isEnglish ? "ru" : "en")}
            >
              <Flag language={language} />
              <span>{language.toUpperCase()}</span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero section-frame" aria-labelledby="hero-title" ref={heroRef}>
          <div className="hero-copy">
            <h1 id="hero-title">
              {isEnglish ? "Digital life" : "Пожилым людям"}
              <span>{isEnglish ? "made easier" : "понятен цифровой мир"}</span>
            </h1>
            <p className="hero-subtitle">
              {isEnglish
                ? "Helping the non-digital generation set up smartphones and digital services."
                : "Помогаем настроить смартфон и цифровые сервисы не цифровому поколению"}
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="mailto:hello@opora.example">
                <Headset size={18} weight="bold" aria-hidden="true" />
                <span>{isEnglish ? "Get support" : "Подключить поддержку"}</span>
              </a>
            </div>
          </div>

          <figure className="hero-media">
            <img src="/assets/opora-hero.png" alt={isEnglish ? "A peaceful landscape seen through a window" : "Спокойный домашний пейзаж за окном"} />
          </figure>
        </section>

        <Reveal className="section-wrap pricing-wrap" delay={80}>
          <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
            <div className="pricing-intro">
              <Reveal className="pricing-title-reveal" delay={0}>
                <h2 id="pricing-title">{isEnglish ? "Digital support for loved ones" : "Цифровая поддержка близких"}</h2>
              </Reveal>
            </div>
            <div className="pricing-grid">
              {plans.map((plan, index) => (
                <Reveal className="plan-card-reveal" delay={720 + index * 300} key={plan.name}>
                  <article className={`plan-card${plan.featured ? " is-featured" : ""}`}>
                    <div className="plan-art" aria-hidden="true">
                      <img src={planImages[index]} alt="" />
                    </div>
                    <div>
                      <h3>{isEnglish ? englishPlans[index].name : plan.name}</h3>
                      <p>{isEnglish ? englishPlans[index].description : plan.description}</p>
                    </div>
                      <strong className="plan-price" aria-label={`${plan.price.toFixed(2)} в месяц`}>
                        <CurrencyPrice value={plan.price} />
                        <small>{isEnglish ? "/mo" : "/мес"}</small>
                      </strong>
                    <ul>
                      {plan.features.map((feature, featureIndex) => (
                        <li key={feature}>{isEnglish ? englishPlans[index].features[featureIndex] : feature}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <Reveal className="section-wrap app-panel-wrap" delay={120}>
          <section className="app-panel" id="app" aria-labelledby="app-panel-title">
            <div className="app-section-heading">
              <span className="app-eyebrow">{isEnglish ? "CLEAR AT EVERY STEP" : "ПОНЯТНО НА КАЖДОМ ШАГЕ"}</span>
              <h2 id="app-panel-title">{isEnglish ? "A simple path from question to solution" : "Как устроена помощь — от вопроса до результата"}</h2>
              <p>{isEnglish ? "No complicated menus. Choose what is not working, and a real person will guide you through it." : "Без сложных меню: человек выбирает, что не получается, а оператор спокойно помогает разобраться."}</p>
            </div>

            <div className="app-journey">
              <div className="app-steps" role="group" aria-label={isEnglish ? "Digital support steps" : "Этапы цифровой помощи"}>
                <button
                  type="button"
                  className={`app-step${activeHelpStep === 0 ? " is-active" : ""}`}
                  aria-pressed={activeHelpStep === 0}
                  onClick={() => setActiveHelpStep(0)}
                >
                  <span className="app-step-number">01</span>
                  <span className="app-step-copy"><strong>{isEnglish ? "Choose what you need help with" : "Человек выбирает, что не получается"}</strong><span>{isEnglish ? "For example, opening an app or setting up a video call." : "Например, войти в приложение или настроить видеозвонок."}</span></span>
                  <span className="app-step-indicator" aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  className={`app-step${activeHelpStep === 1 ? " is-active" : ""}`}
                  aria-pressed={activeHelpStep === 1}
                  onClick={() => setActiveHelpStep(1)}
                >
                  <span className="app-step-number">02</span>
                  <span className="app-step-copy"><strong>{isEnglish ? "A support guide helps" : "Оператор помогает"}</strong><span>{isEnglish ? "They take it one step at a time, remotely and in plain language." : "Спокойно проходит всё вместе с человеком, удалённо и простыми словами."}</span></span>
                  <span className="app-step-indicator" aria-hidden="true">↗</span>
                </button>
                <button
                  type="button"
                  className={`app-step${activeHelpStep === 2 ? " is-active" : ""}`}
                  aria-pressed={activeHelpStep === 2}
                  onClick={() => setActiveHelpStep(2)}
                >
                  <span className="app-step-number">03</span>
                  <span className="app-step-copy"><strong>{isEnglish ? "Family sees the outcome" : "Семья видит итог"}</strong><span>{isEnglish ? "A short update after each request. If a technician is needed, the visit is agreed in advance." : "Короткий отчёт после помощи. Если нужен мастер — заранее согласуем визит."}</span></span>
                  <span className="app-step-indicator" aria-hidden="true">↗</span>
                </button>
              </div>

              <div className="app-demo" aria-label="Пример будущего экрана приложения" aria-live="polite">
                <div className="app-demo-topline">
                  <span className="app-demo-brand"><span className="app-demo-mark" aria-hidden="true">l</span>Lumo</span>
                  <span className="app-demo-caption">{isEnglish ? "APP PREVIEW" : "ПРИМЕР БУДУЩЕГО ЭКРАНА"}</span>
                </div>
                <div className="app-window">
                <div className="app-window-top">
                  <span className="app-window-title">{isEnglish ? (activeHelpStep === 0 ? "New request" : activeHelpStep === 1 ? "Support is here" : "Request summary") : (activeHelpStep === 0 ? "Новая задача" : activeHelpStep === 1 ? "Помощь рядом" : "Итог обращения")}</span>
                  <span className="app-status"><i aria-hidden="true" />{isEnglish ? (activeHelpStep === 1 ? "Guide is online" : activeHelpStep === 2 ? "Completed" : "Ready to start") : (activeHelpStep === 1 ? "Оператор на связи" : activeHelpStep === 2 ? "Готово" : "Можно начать")}</span>
                </div>
                <div className={`app-demo-content app-demo-content-${activeHelpStep}`}>
                  {activeHelpStep === 0 && <>
                    <span className="app-window-kicker">{isEnglish ? "Where shall we start?" : "С чего начнём?"}</span>
                    <h3>{isEnglish ? "What do you need help with?" : "Что не получается?"}</h3>
                    <p>{isEnglish ? "Choose a topic and a guide will help you." : "Выберите тему — оператор поможет разобраться."}</p>
                    <div className="app-task-list"><span>{isEnglish ? "Open an app" : "Войти в приложение"}</span><span>{isEnglish ? "Set up a video call" : "Настроить видеозвонок"}</span><span>{isEnglish ? "Find a setting" : "Найти нужную настройку"}</span></div>
                  </>}
                  {activeHelpStep === 1 && <>
                    <span className="app-window-kicker">{isEnglish ? "One small step at a time" : "Спокойно, шаг за шагом"}</span>
                    <h3>{isEnglish ? "We’ll figure it out together" : "Разберёмся вместе"}</h3>
                    <div className="app-chat-thread"><span className="app-chat-bubble is-user">{isEnglish ? "I can’t open a photo" : "Не получается открыть фото"}</span><span className="app-chat-bubble">{isEnglish ? "Let’s try together. I’ll show you what to tap." : "Давайте посмотрим вместе. Я подскажу, куда нажать."}</span><span className="app-chat-note">{isEnglish ? "Clear, patient guidance" : "Оператор объясняет простыми словами"}</span></div>
                  </>}
                  {activeHelpStep === 2 && <>
                    <span className="app-window-kicker">{isEnglish ? "Request complete" : "Задача завершена"}</span>
                    <h3>{isEnglish ? "All set" : "Всё получилось"}</h3>
                    <p>{isEnglish ? "The video call is ready. Your loved one can now make one on their own." : "Видеозвонок настроен. Близкий знает, как позвонить самостоятельно."}</p>
                    <div className="app-result-card"><span className="app-result-check" aria-hidden="true">✓</span><span><strong>{isEnglish ? "A note for the family" : "Короткий отчёт для семьи"}</strong><small>{isEnglish ? "What we did and what to remember" : "Что сделали и что важно помнить"}</small></span></div>
                  </>}
                </div>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <strong>{isEnglish ? "Digital support for loved ones" : "Цифровая поддержка близких"}</strong>
            <p>{isEnglish ? "Helping the non-digital generation feel at home online." : "Помогаем вкатиться в цифровой мир не цифровым людям"}</p>
            <span className="footer-address">101 Bluebird Way, Santa Monica, CA</span>
          </div>
          <nav className="footer-nav" aria-label={isEnglish ? "Footer navigation" : "Навигация в подвале"}>
            <a href="#top">{isEnglish ? "Home" : "Главная"}</a>
            <a href="#pricing">{isEnglish ? "Plans" : "Тарифы"}</a>
            <a href="#app">{isEnglish ? "How it works" : "Приложение"}</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <span>Lumo LLC 2026</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
