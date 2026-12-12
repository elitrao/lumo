import { CreditCard, ClipboardText, HouseLine, VideoCamera, ArrowRight, ArrowUpRight, ArrowUp, Check, Headset, UserPlus } from "@phosphor-icons/react";
import "./new-ui.css";
import { useState, useEffect } from "react";
import { List, X } from "@phosphor-icons/react";
import "./phone.css";

const dialogue = [
  ["Мам, ты меня видишь? 👋", "Вижу, родной! 💙", "Mum, can you see me? 👋", "I can, sweetheart! 💙"],
  ["Уже обжился в Испании?", "Да, вчера разобрал последний чемодан 😅", "Settling in Spain yet?", "Just unpacked my last suitcase 😅"],
  ["Мам, а ты как там?", "Всё хорошо. Скучаю по тебе", "How are you, Mum?", "I’m good. I miss you"],
  ["Покажешь новую квартиру?", "Сейчас скину фотку с балкона 🌊", "Can I see your new flat?", "I’ll send a photo from the balcony 🌊"],
  ["Люблю тебя, мам 💙", "И я тебя, родной!", "Love you, Mum 💙", "Love you too, sweetheart!"],
];

function HeroChat({ en }) {
  const [index, setIndex] = useState(0);
  const [first, second] = dialogue[index].slice(en ? 2 : 0);
  const mumStarts = index % 2 === 1;
  return (
    <div className="hero-chat">
      <span className={mumStarts ? "chat-answer" : "chat-question"}
        onAnimationIteration={() => setIndex(i => (i + 1) % dialogue.length)}>{first}</span>
      <span className={mumStarts ? "chat-typing chat-question" : "chat-typing"}><i/><i/><i/></span>
      <span className={mumStarts ? "chat-question" : "chat-answer"}>{second}</span>
    </div>
  );
}

const services = [
  ["WhatsApp", "whatsapp", "#50dc8b"], ["Telegram", "telegram", "#49b8ff"],
  ["Viber", "viber", "#ab95ff"], ["Instagram", "instagram", "#ff76a7"],
  ["Discord", "discord", "#8592ff"], ["Facebook", "facebook", "#508dff"],
  ["YouTube", "youtube", "#ff5252"], ["LinkedIn", "linkedin", "#55baff"],
  ["X", "x-twitter", "#fff"],
];

function ServiceStrip({ en }) {
  return (
    <div className="service-strip">
      <strong>{en ? "Access to" : "Доступ к"}</strong>
      <div className="service-window">
        <div className="service-track">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1}>
              {services.map(([name, icon, color]) => (
                <li key={icon}>
                  <i aria-hidden="true" style={{ backgroundColor: color, maskImage: `url(/assets/services/${icon}.svg)` }} />
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}

const journey = [
  [CreditCard, "Выберите тариф", "Оформите подписку для одного близкого или всей семьи.",
    "Choose a plan", "Sign up for one loved one or the whole family."],
  [ClipboardText, "Оставьте заявку", "Укажите адрес близкого и расскажите, с чем нужна помощь.",
    "Send a request", "Tell us where your loved one lives and what they need help with."],
  [HouseLine, "Мы приедем", "Специалист настроит смартфон и приложения у близкого дома.",
    "We visit", "A specialist sets up the phone and apps at your loved one’s home."],
  [VideoCamera, "Выйдем на связь", "Поможем близкому позвонить вам по видео и пришлём отчёт о настройке.",
    "Make a video call", "We help your loved one video call you and send you a setup report."],
  [Headset, "Останемся рядом", "Если появятся вопросы, близкий сможет обратиться к нам в приложении Lumo.",
    "Get ongoing help", "Your loved one can ask us for help in the Lumo app whenever questions come up."],
];

function Guide({ en, title, Reveal }) {
  return (
    <section className="blue-block" id="app" aria-labelledby="guide-title">
      <Reveal><h2 id="guide-title">{title}
        <svg className="guide-swoop" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M8 16C45 7 70 33 49 47C28 61 19 32 48 30C78 28 91 61 67 88M54 63L66 90L94 78" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg></h2></Reveal>
      <ol className="guide">
        {journey.map(([Icon, ru, body, english, description], i) => (
          <li key={ru}>
            <Reveal delay={i * 150} className="guide-step">
              <div className="guide-icon" aria-hidden="true">
                <Icon weight="duotone" />
                <span>0{i + 1}</span>
              </div>
              <div>
                <h3>{en ? english : ru}</h3>
                <p>{en ? description : body}</p>
              </div>
              {i < journey.length - 1 && <ArrowRight className="guide-arrow" weight="bold" aria-hidden="true" />}
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

const telegramUrl = import.meta.env.VITE_TELEGRAM_URL || "https://telegram.org/";

function Footer({ en, pricing, how }) {
  return (
    <footer className="lumo-end">
      <section className="channel" aria-labelledby="channel-title">
        <div>
          <h2 id="channel-title">{en ? "Lumo on Telegram" : "Lumo в Telegram"}</h2>
          <p>{en ? "Short guides you can send to family, from making text bigger to starting a video call." : "Как увеличить шрифт или запустить видеозвонок? Делимся короткими инструкциями, которые можно переслать близким."}</p>
          <a href={telegramUrl} target="_blank" rel="noopener noreferrer">
            {en ? "Open Telegram" : "Открыть Telegram"} <ArrowUpRight weight="bold"/>
          </a>
        </div>
        <svg className="flight" viewBox="0 0 460 260" fill="none" aria-hidden="true">
          <path d="M8 203C49 243 183 206 151 149C125 103 58 193 161 204Q215 210 272 146" stroke="currentColor" strokeWidth="4" strokeDasharray="9 12" strokeLinecap="round"/>
          <g className="plane" stroke="#08080a" strokeWidth="5" strokeLinejoin="round">
            <path d="M217 104L408 32Q424 27 420 47L377 222Q374 235 360 225L302 181L268 207Z" fill="#09090b"/>
            <path d="M208 93L402 22Q419 16 415 35L372 210Q369 223 355 213L298 169L264 196L253 129L208 111Q190 102 208 93Z" fill="#fffaf0"/>
            <path d="M253 129L376 57L288 147L264 196Z" fill="#bcb1ff"/>
            <path d="M264 196L288 147L307 176Z" fill="#647add"/>
            <path d="M288 147L355 213" strokeLinecap="round"/>
            <path d="M261 36v34M244 53h34M407 157v26M394 170h26" strokeLinecap="round"/>
          </g>
        </svg>
      </section>
      <div className="end-links">
        <a href="#top"><img src="/assets/lumo-pop.svg" alt="Lumo" width="116" height="36"/></a>
        <a href="#pricing">{pricing}</a>
        <a href="#app">{how}</a>
        <a href="#top">{en ? "Back to top" : "Наверх"} <ArrowUp weight="bold"/></a>
        <small>© Lumo LLC 2026</small>
      </div>
    </footer>
  );
}

function PhoneIntro({en, language, setLanguage, Flag, how, pricing}) {
  const [open, toggle] = useState(false);
  return <>
    <header className="phone-bar" onKeyDown={e => e.key === "Escape" && toggle(false)}>
      <a href="#top" onClick={() => toggle(false)}><img width="98" src="/assets/lumo-pop.svg" alt="Lumo"/></a>
      <button aria-label={en ? "На русский" : "Switch to English"} onClick={() => setLanguage(en ? "ru" : "en")}><Flag language={language}/>{language.toUpperCase()}</button>
      <button aria-expanded={open} aria-label={en ? "Menu" : "Меню"} onClick={() => toggle(!open)}>{open ? <X/> : <List/>}</button>
      {open && <nav onClick={() => toggle(false)}><a href="#pricing">{pricing}</a><a href="#app">{how}</a><a href="#channel-title">Telegram</a></nav>}
    </header>
    <section className="phone-intro" onClick={() => toggle(false)}>
      <h1>{en ? "Loved ones" : "Близкие"}<br/><em>{en ? "online" : "онлайн"}</em></h1>
      <div className="phone-story" aria-hidden="true">
        <img src="/assets/lumo-iso.svg" alt=""/>
        <HeroChat en={en}/>
        <img src="/assets/lumo-iso.svg" alt=""/>
      </div>
      <p>{en ? "We’ll set up your loved ones’ phones so you can stay in touch from abroad." : "Настроим смартфон вашим близким, чтобы вы оставались на связи даже из разных стран"}</p>
      <a href="#pricing">{en ? "Choose a plan" : "Выбрать тариф"} <ArrowRight weight="bold"/></a>
    </section>
  </>;
}

export function NewUI({ language, setLanguage, plans, Reveal, Flag, CurrencyPrice }) {
  const [phone, setPhone] = useState(() => window.matchMedia("(max-width:740px)").matches);
  const [selected, select] = useState(0);
  useEffect(() => {
    const query = window.matchMedia("(max-width:740px)");
    const update = () => setPhone(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const en = language === "en";
  const how = en ? "How it works" : "Как это работает";
  const pricing = en ? "Plans" : "Тарифы";
  return (
    <div className="blueprint" id="top">
      {phone ? <PhoneIntro {...{en, language, setLanguage, Flag, how, pricing}}/> : <header>
        <a className="blue-logo" href="#top"><img src="/assets/lumo-pop.svg" alt="Lumo" width="202" height="62" /></a>
        <nav><a href="#pricing">{pricing}</a><a href="#app">{how}</a></nav>
        <button onClick={() => setLanguage(en ? "ru" : "en")} aria-label={en ? "Перейти на русский" : "Switch to English"}><Flag language={language} />{language.toUpperCase()}</button>
      </header>}
      <main>
        {!phone && <section className="blue-hero"
          onPointerMove={event => {
            if (event.pointerType !== "mouse") return;
            const hero = event.currentTarget;
            const rect = hero.getBoundingClientRect();
            hero.style.setProperty("--pop-x", ((event.clientX - rect.left) / rect.width - .5) * 24 + "px");
            hero.style.setProperty("--pop-y", ((event.clientY - rect.top) / rect.height - .5) * 20 + "px");
          }}
          onPointerLeave={({ currentTarget }) => {
            currentTarget.style.removeProperty("--pop-x");
            currentTarget.style.removeProperty("--pop-y");
          }}>
          <div className="blue-copy">
            <h1>{en ? "Loved ones" : "Близкие"}<br/><em>{en ? "online" : "онлайн"}</em></h1>
            <p>{en ? "You’re abroad. We’re here for your loved ones. We’ll set up their phones and help you stay in touch." : "Вы за границей. Мы рядом с вашими близкими. Настроим смартфон и поможем оставаться на связи."}</p>
            <a href="mailto:hello@opora.example">
              {en ? "Get Lumo" : "Подключить Lumo"}
              <UserPlus weight="bold" aria-hidden="true" />
            </a>
          </div>
          <div className="pop-art" aria-hidden="true">
            {["nw", "ne", "sw", "se"].map(corner => (
              <img key={corner} className={`pop-${corner}`} src="/assets/lumo-iso.svg" alt="" />
            ))}
            <HeroChat en={en} />
          </div>
        </section>}
        <ServiceStrip en={en} />
        <section className="blue-block" id="pricing">
          <Reveal>
            <h2 className="pricing-title">
              {en ? "How much does it " : "Что по "}
              <span className="price-mark">{en ? "cost" : "ценам"}
                <svg viewBox="0 0 320 120" preserveAspectRatio="none" fill="none" aria-hidden="true">
                  <path pathLength="1" d="M160 6C42 6 5 16 5 60S42 114 160 114S315 104 315 60S278 6 160 6Z" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round"/>
                </svg>
              </span>?
            </h2>
          </Reveal>
          {phone && <div className="plan-picker">{plans.map((plan,i) =>
            <button key={plan.name} aria-pressed={selected === i} onClick={() => select(i)}>{plan.name}</button>)}</div>}
          <div className="blue-grid">
            {(phone ? [plans[selected]] : plans).map((plan, i) => <Reveal key={phone ? "current" : plan.price} delay={i * 200}>
              <article className={plan.priority ? "family" : "personal"}>
                <h3>{plan.name}</h3>
                <div className="plan-art" aria-hidden="true">
                  {Array.from({ length: plan.people }, (_, n) => <img key={n} src="/assets/lumo-iso.svg" alt="" />)}
                </div>
                <strong><CurrencyPrice value={plan.price} en={en}/><small>{en ? "/mo" : "/мес."}</small></strong>
                <div className="plan-limits">
                  <span>{plan.people === 1 ? (en ? "1 person" : "1 близкий") : (en ? "Up to 3 people" : "До 3 близких")}</span>
                  <span>{en ? `Up to ${plan.devices} devices` : `До ${plan.devices} устройств`}</span>
                </div>
                <ul>
                  {(en ? ["VPN setup and configuration", "Help with apps", "Video support"] : ["Установка и настройка VPN", "Помощь с приложениями", "Поддержка по видеосвязи"]).map(feature =>
                    <li key={feature}><Check weight="bold"/>{feature}</li>)}
                  <li><Check weight="bold"/>{plan.priority ? (en ? "Priority queue" : "Приоритетная очередь") : (en ? "Standard queue" : "Обычная очередь")}</li>
                </ul>
                {phone && <a className="phone-connect" href={"mailto:hello@opora.example?subject=Lumo%20"+plan.name}>{en ? "Get" : "Подключить"} {plan.name} <UserPlus/></a>}
              </article>
            </Reveal>)}
          </div>
        </section>
        <Guide en={en} title={how} Reveal={Reveal} />
      </main>
      <Footer en={en} pricing={pricing} how={how} />
    </div>
  );
}
