import { ArrowUp, ArrowUpRight, Calculator, Headset, Tag } from "@phosphor-icons/react";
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

const economicsDefaults = {
  operatorHourly: 12,
  taskMinutes: 30,
  diagnosisMinutes: 20,
  masterShare: 8,
  masterPayout: 20,
  paymentFee: 3.2,
  otherVariable: 1.5,
  cac: 25,
  churn: 8,
  fixedCosts: 500,
  activeClients: 100,
};

const masterFactors = [0, 0.75, 1.2];

function formatEuro(value, digits = 1) {
  const numeric = Number.isFinite(value) ? value : 0;
  const sign = numeric < 0 ? "−" : "";
  return `${sign}€${Math.abs(numeric).toLocaleString("ru-RU", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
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

function NumberField({ label, value, onChange, suffix, min = 0, step = 1 }) {
  return (
    <label className="economics-field">
      <span>{label}</span>
      <span className="economics-input-wrap">
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={onChange}
        />
        <em>{suffix}</em>
      </span>
    </label>
  );
}

function UnitEconomicsSimulator() {
  const [assumptions, setAssumptions] = useState(economicsDefaults);
  const [planValues, setPlanValues] = useState(() => plans.map(({ name, price }, index) => ({
    name,
    price,
    tasks: [1, 3, 6][index],
  })));

  const updateAssumption = (key) => (event) => {
    const value = Number(event.target.value);
    setAssumptions((current) => ({ ...current, [key]: Number.isFinite(value) ? value : 0 }));
  };

  const updatePlan = (index, key) => (event) => {
    const value = Number(event.target.value);
    setPlanValues((current) => current.map((plan, planIndex) => (
      planIndex === index ? { ...plan, [key]: Number.isFinite(value) ? value : 0 } : plan
    )));
  };

  const reset = () => {
    setAssumptions(economicsDefaults);
    setPlanValues(plans.map(({ name, price }, index) => ({ name, price, tasks: [1, 3, 6][index] })));
  };

  const results = planValues.map((plan, index) => {
    const taskCost = plan.tasks * assumptions.taskMinutes / 60 * assumptions.operatorHourly;
    const diagnosisCost = assumptions.diagnosisMinutes / 60 * assumptions.operatorHourly;
    const masterCost = masterFactors[index] * assumptions.masterShare / 100 * assumptions.masterPayout;
    const paymentCost = plan.price * assumptions.paymentFee / 100;
    const recurringCost = taskCost + masterCost + paymentCost + assumptions.otherVariable;
    const firstMonthCost = recurringCost + diagnosisCost;
    const recurringProfit = plan.price - recurringCost;
    const firstMonthProfit = plan.price - firstMonthCost;
    const margin = plan.price > 0 ? recurringProfit / plan.price * 100 : 0;
    const payback = recurringProfit > 0 ? assumptions.cac / recurringProfit : null;
    const breakEven = recurringProfit > 0 ? Math.ceil(assumptions.fixedCosts / recurringProfit) : null;
    const ltv = recurringProfit > 0 ? recurringProfit / Math.max(assumptions.churn / 100, 0.01) : 0;

    return {
      ...plan,
      recurringCost,
      firstMonthCost,
      recurringProfit,
      firstMonthProfit,
      margin,
      payback,
      breakEven,
      ltv,
    };
  });

  const starter = results[0];
  const starterMonthlyResult = starter.recurringProfit * assumptions.activeClients - assumptions.fixedCosts;

  return (
    <Reveal className="section-wrap economics-wrap" delay={180}>
      <section className="economics-section" id="economics" aria-labelledby="economics-title">
        <div className="economics-intro">
          <div>
            <h2 id="economics-title">Проверим тарифы до запуска</h2>
            <p>
              Меняй вводные и сразу увидишь, сколько остаётся после оператора, мастера и платежей.
              Это рабочая гипотеза — после первых 10–20 семей подставим фактические цифры.
            </p>
          </div>
          <div className="economics-badge">
            <Calculator size={19} weight="bold" aria-hidden="true" />
            <span>Симулятор в евро</span>
          </div>
        </div>

        <div className="economics-layout">
          <aside className="economics-controls" aria-label="Вводные для расчёта">
            <div className="economics-controls-head">
              <h3>Вводные</h3>
              <button type="button" onClick={reset}>Сбросить</button>
            </div>
            <div className="economics-fields">
              <NumberField label="Ставка оператора" value={assumptions.operatorHourly} onChange={updateAssumption("operatorHourly")} suffix="€ / час" step={0.5} />
              <NumberField label="Время одной задачи" value={assumptions.taskMinutes} onChange={updateAssumption("taskMinutes")} suffix="мин" />
              <NumberField label="Первичная диагностика" value={assumptions.diagnosisMinutes} onChange={updateAssumption("diagnosisMinutes")} suffix="мин" />
              <NumberField label="Доля задач с мастером" value={assumptions.masterShare} onChange={updateAssumption("masterShare")} suffix="%" step={0.5} />
              <NumberField label="Выплата мастеру" value={assumptions.masterPayout} onChange={updateAssumption("masterPayout")} suffix="€" step={0.5} />
              <NumberField label="Комиссия платежа" value={assumptions.paymentFee} onChange={updateAssumption("paymentFee")} suffix="%" step={0.1} />
              <NumberField label="Прочие расходы" value={assumptions.otherVariable} onChange={updateAssumption("otherVariable")} suffix="€ / клиент" step={0.5} />
              <NumberField label="Привлечение клиента" value={assumptions.cac} onChange={updateAssumption("cac")} suffix="€" step={0.5} />
              <NumberField label="Месячный отток" value={assumptions.churn} onChange={updateAssumption("churn")} suffix="%" step={0.5} />
              <NumberField label="Постоянные расходы" value={assumptions.fixedCosts} onChange={updateAssumption("fixedCosts")} suffix="€ / мес" step={10} />
              <NumberField label="Активных клиентов" value={assumptions.activeClients} onChange={updateAssumption("activeClients")} suffix="чел" />
            </div>
          </aside>

          <div className="economics-output">
            <div className="economics-results">
              {results.map((result, index) => (
                <article className={`economics-plan${index === 1 ? " is-featured" : ""}`} key={result.name}>
                  <div className="economics-plan-head">
                    <h3>{result.name}</h3>
                    <span>{result.tasks} задач</span>
                  </div>
                  <div className="economics-plan-edit">
                    <label>
                      <span>Цена</span>
                      <input type="number" min="0" step="1" value={result.price} onChange={updatePlan(index, "price")} aria-label={`Цена тарифа ${result.name}`} />
                      <em>€ / мес</em>
                    </label>
                    <label>
                      <span>Задач</span>
                      <input type="number" min="0" step="1" value={result.tasks} onChange={updatePlan(index, "tasks")} aria-label={`Количество задач тарифа ${result.name}`} />
                    </label>
                  </div>
                  <dl className="economics-metrics">
                    <div><dt>Себестоимость, 1-й месяц</dt><dd>{formatEuro(result.firstMonthCost)}</dd></div>
                    <div><dt>Маржа, повторный месяц</dt><dd className={result.recurringProfit < 0 ? "is-negative" : ""}>{formatEuro(result.recurringProfit)}</dd></div>
                    <div><dt>Маржинальность</dt><dd>{Math.round(result.margin)}%</dd></div>
                    <div><dt>Окупаемость привлечения</dt><dd>{result.payback ? `${result.payback.toFixed(1)} мес` : "не окупается"}</dd></div>
                  </dl>
                  <p className={`economics-status${result.firstMonthProfit < 0 ? " is-negative" : ""}`}>
                    {result.firstMonthProfit < 0 ? "Убыточен в первый месяц" : `Первый месяц: ${formatEuro(result.firstMonthProfit)}`}
                  </p>
                </article>
              ))}
            </div>

            <div className={`economics-summary${starter.firstMonthProfit < 0 ? " is-warning" : ""}`}>
              <div>
                <strong>{formatEuro(starter.firstMonthProfit)}</strong>
                <span>остаётся с одного клиента на «Спокойствии» в первый месяц</span>
              </div>
              <div>
                <strong>{starter.breakEven ?? "—"}</strong>
                <span>клиентов нужно на «Спокойствии», чтобы покрыть постоянные расходы</span>
              </div>
              <div>
                <strong>{formatEuro(starterMonthlyResult, 0)}</strong>
                <span>результат в месяц при {assumptions.activeClients} клиентах на «Спокойствии»</span>
              </div>
            </div>

            <p className="economics-footnote">
              LTV по текущему сценарию для «Спокойствия»: {formatEuro(starter.ltv, 0)}. Если фактическая задача длится дольше или чаще требует мастера, подними цену или сократи лимит.
            </p>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function App() {
  const [isCompactHeader, setIsCompactHeader] = useState(false);

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setIsCompactHeader(window.scrollY > 96);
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

  return (
    <div className="site-shell" id="top">
      <header className={`site-header${isCompactHeader ? " is-compact" : ""}`}>
        <div className="header-pill">
          <a className="brand-logo" href="#top" aria-label="Lumo — на главную">
            <svg className="brand-logo-mark" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M7 16a9 9 0 0 1 9-9h9v9a9 9 0 0 1-9 9H7v-9Z" />
              <circle cx="16" cy="16" r="3" />
            </svg>
            <span>Lumo</span>
          </a>
          <nav className="main-nav" aria-label="Основная навигация">
            <a href="#top">Главная</a>
            <a href="#pricing">Тарифы</a>
            <a href="#economics">Экономика</a>
          </nav>
          <a
            className="header-cta"
            href={isCompactHeader ? "#top" : "mailto:hello@opora.example"}
            aria-label={isCompactHeader ? "Вернуться наверх" : "Оставить заявку"}
            title={isCompactHeader ? "Вернуться наверх" : undefined}
          >
            <span className="header-cta-label">Оставить заявку</span>
            {isCompactHeader ? (
              <ArrowUp size={18} weight="bold" aria-hidden="true" />
            ) : (
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
            )}
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 id="hero-title">
              Пожилым людям
              <span>понятен цифровой мир</span>
            </h1>
            <p className="hero-subtitle">
              Помогаем освоить смартфон и цифровые сервисы спокойно, шаг за шагом и без ощущения «я не справлюсь».
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="mailto:hello@opora.example">
                <Headset size={18} weight="bold" aria-hidden="true" />
                <span>Подключить поддержку</span>
              </a>
              <a className="text-link pricing-link" href="#pricing">
                <span>Тарифы</span>
                <Tag size={18} weight="bold" aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="hero-media">
            <img src="/assets/opora-hero.png" alt="Спокойный домашний пейзаж за окном" />
          </figure>
        </section>

        <Reveal className="section-wrap pricing-wrap" delay={80}>
          <section className="pricing-section" id="pricing" aria-labelledby="pricing-title">
            <div className="pricing-intro">
              <Reveal className="pricing-title-reveal" delay={0}>
                <h2 id="pricing-title">Цифровая поддержка близких</h2>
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
                      <h3>{plan.name}</h3>
                      <p>{plan.description}</p>
                    </div>
                      <strong className="plan-price" aria-label={`${plan.price.toFixed(2)} в месяц`}>
                        <CurrencyPrice value={plan.price} />
                        <small>/мес</small>
                      </strong>
                    <ul>
                      {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        </Reveal>

        <UnitEconomicsSimulator />

        <Reveal className="section-wrap app-panel-wrap" delay={120}>
          <section className="app-panel" id="app" aria-labelledby="app-panel-title">
            <div className="app-panel-copy">
              <h2 id="app-panel-title">Как будет работать приложение</h2>
              <p>
                Один экран для задачи, помощи и результата — без лишних звонков и сложных терминов.
              </p>
              <div className="app-flow" aria-label="Как будет работать приложение">
                <div><strong>01</strong><span>Человек выбирает задачу</span></div>
                <div><strong>02</strong><span>Получает помощь оператора</span></div>
                <div><strong>03</strong><span>При необходимости подключается мастер</span></div>
              </div>
            </div>
            <div className="app-mockup" aria-label="Предпросмотр будущего приложения">
              <div className="app-window">
                <div className="app-window-top">
                  <span className="app-window-title">Цифровая поддержка</span>
                  <span className="app-status">На связи</span>
                </div>
                <div className="app-window-card">
                  <span className="app-window-kicker">Сегодня</span>
                  <h3>Чем помочь?</h3>
                  <p>Выберите задачу — мы проведём вас по шагам.</p>
                  <div className="app-task-list">
                    <span>Разобраться со смартфоном</span>
                    <span>Настроить приложение</span>
                    <span>Решить цифровой вопрос</span>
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
            <strong>Цифровая поддержка близких</strong>
            <p>Помогаем вкатиться в цифровой мир не цифровым людям</p>
            <span className="footer-address">101 Bluebird Way, Santa Monica, CA</span>
          </div>
          <nav className="footer-nav" aria-label="Навигация в подвале">
            <a href="#top">Главная</a>
            <a href="#pricing">Тарифы</a>
            <a href="#economics">Экономика</a>
            <a href="#app">Приложение</a>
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
