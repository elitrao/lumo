import { useEffect, useRef, useState } from "react";
import { NewUI } from "./NewUI.jsx";

const currencies = ["€", "£", "$"];

const plans = [
  { name: "Personal", price: 24.90, people: 1, devices: 3, priority: false },
  { name: "Family", price: 39.90, people: 3, devices: 6, priority: true },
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

function CurrencyPrice({ value, en, months, discount }) {
  const [currencyIndex, setCurrencyIndex] = useState(0);
  const cents = Math.round(value * (100 - discount));
  const format = amount => (amount / 100).toFixed(2).replace(".", en ? "." : ",");
  const symbol = currencies[currencyIndex];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrencyIndex((current) => (current + 1) % currencies.length);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="plan-cost" key={months}>
    <strong><span className="currency-price" aria-label={symbol + format(cents)}>
      <span key={currencyIndex} className="price-currency" aria-hidden="true">
        {currencies[currencyIndex]}
      </span>
      <span className="price-value">{format(cents)}</span>
    </span><small>{en ? "/mo" : "/мес."}</small></strong>
    {discount > 0 && <div className="plan-total">
      <s>{symbol}{format(Math.round(value * 100) * months)}</s>
      <b>{symbol}{format(cents * months)}</b> {en ? "for" : "за"} {months} {en ? "months" : "мес."}
    </div>}
    </div>
  );
}

function BootScreen({ en, onDone }) {
  const messages = en
    ? ["Setting up VPN", "Helping Mum call you from Russia", "Bringing family closer"]
    : ["Настраиваем VPN", "Помогаем маме позвонить вам из России", "Становимся ближе"];

  return (
    <div className="boot-screen" role="status" onAnimationEnd={event => {
      if (event.target === event.currentTarget) onDone();
    }}>
      <img className="boot-brand" src="/assets/lumo-pop.svg" alt={en ? "Loading Lumo" : "Загрузка Lumo"} />
      <div className="boot-messages" aria-hidden="true">
        {messages.map((message, i) => <span key={message} style={{ animationDelay: i * 1.15 + "s" }}>{message}</span>)}
      </div>
      <div className="boot-progress" aria-hidden="true">
        <div><img src="/assets/lumo-iso.svg" alt="" /></div>
      </div>
    </div>
  );
}

export function App() {
  const [language, setLanguage] = useState(() => new URLSearchParams(location.search).get("lang") === "en" ? "en" : "ru");
  const [isBooting, setIsBooting] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <>
    {isBooting && <BootScreen en={language === "en"} onDone={() => setIsBooting(false)} />}
    <NewUI language={language} setLanguage={setLanguage}
        plans={plans}
        Reveal={Reveal} Flag={Flag} CurrencyPrice={CurrencyPrice} />
  </>
}
