import { CreditCard, ClipboardText, HouseLine, VideoCamera, ArrowRight, ArrowUpRight, ArrowUp, Check, Headset, UserPlus } from "@phosphor-icons/react";
import "./new-ui.css";
import { useState, useEffect } from "react";
import { ArrowDown, Tag, List, X } from "@phosphor-icons/react";
import "./phone.css";
import "./faq.css";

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
  [Headset, "Поддержка в Lumo", "Когда приложение выйдет, покажем близкому, как прямо с телефона попросить нас о помощи.",
    "Support in Lumo", "Once the app launches, we’ll show your loved one how to ask us for help right from their phone."],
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
            <Reveal delay={(i + 1) * 300} className="guide-step">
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
      <Reveal className="guide-action" delay={(journey.length + 1) * 300}>
        <a href="#pricing">{en ? "Choose a plan" : "Выбрать тариф"} <Tag weight="bold" aria-hidden="true"/></a>
      </Reveal>
    </section>
  );
}

const telegramUrl = import.meta.env.VITE_TELEGRAM_URL || "https://t.me/lumofamily";

const questions = [
  ["Что такое Lumo?", "What is Lumo?",
    "Lumo помогает вашим близким в России оставаться с вами на связи, когда вы живёте за границей. Мы настроим смартфон и вместе с ними сделаем первый видеозвонок. А если потом пропадёт звук, перестанет открываться мессенджер или возникнет другой технический вопрос, близкие смогут обратиться прямо к нам.",
    "Lumo helps your family in Russia stay in touch with you while you live abroad. We’ll set up their phones and walk them through their first video call with you. If the sound cuts out, a messaging app won’t open or they have any other tech questions later, they can come straight to us."],
  ["Как Lumo помогает близким?", "How do you help my family?",
    "Начать можно с простого «не получается позвонить». Мы свяжемся с вашим близким, выясним, где возникла сложность, и вместе сделаем пробный звонок. Если нужно, повторим всё ещё раз.",
    "“I can’t make a call” is enough to get started. We’ll contact your loved one, find out where they got stuck and make a test call together. We can go through it again if they need us to."],
  ["Зачем нужно приложение Lumo?", "What’s the Lumo app for?",
    "Мы готовим приложение, чтобы близкие могли сами связаться с нашей поддержкой. Если во время звонка пропадёт звук, достаточно будет открыть Lumo и написать «Я вас не слышу». Мы поможем разобраться, а вам не придётся объяснять настройки на расстоянии.",
    "We’re building the app so your family can reach our support team directly. If the sound cuts out on a call, they’ll be able to open Lumo and write “I can’t hear anything.” We’ll help them sort it out so you don’t have to guide them through the settings from abroad."],
  ["Что входит в подписку?", "What’s included?",
    "Поможем настроить смартфон, установить приложения и разобраться с видеозвонками. Мы сами установим и настроим VPN. Пока действует подписка Lumo, мы автоматически продлеваем VPN без доплат. Ни вам, ни вашим близким ничего делать не нужно. Personal подходит для одного человека и трёх устройств. С Family можно подключить до трёх близких и шести устройств, а ваши обращения получат приоритет.",
    "We help set up phones, install apps and get video calls working. We install and set up the VPN, then renew it automatically at no extra cost while your Lumo subscription is active. Neither you nor your loved ones need to do anything. Personal covers one person and up to three devices. Family covers up to three people and six devices, with priority support."],
  ["Как проходит первое обращение?", "How do we get started?",
    "Выберите тариф и расскажите, кому нужна помощь и что не получается. Мы уточним детали и договоримся о визите. Специалист всё настроит, проверит вместе с вашим близким и расскажет вам, что удалось сделать.",
    "Pick a plan and tell us who needs help and what’s going wrong. We’ll confirm the details and arrange a visit. A specialist will set things up, test them with your loved one and let you know how it went."],
  ["Можно ли помочь родственнику в России?", "Can you help someone in Russia?",
    "Да, даже если вы живёте за границей. Укажите город, где живёт ваш близкий. Мы уточним, возможен ли выезд, и сами свяжемся с ним, чтобы вам не пришлось объяснять настройки на расстоянии.",
    "Yes, even if you live abroad. Tell us which city your loved one lives in. We’ll check whether a home visit is available and contact them directly, so you don’t have to walk them through the settings from afar."],
  ["Как отменить подписку?", "How do I cancel?",
    "Если помощь больше не нужна, подписку можно отменить в любой момент. Близкие смогут обращаться к нам до конца оплаченного периода. Следующего списания не будет.",
    "You can cancel anytime. Your loved ones can still get help until the end of the period you’ve paid for, and you won’t be charged again."]
];

function FAQ({ en }) {
  const [active, setActive] = useState(null);
  return <section id="faq" aria-labelledby="faq-title">
    <div className="faq-inner">
      <h2 id="faq-title">{en ? "Any" : "Есть"} <span>{en ? "questions?" : "вопросы?"}</span>
        <img src="/assets/faq-sticker.svg" alt="" />
      </h2>
      <div>{questions.map(([ru, english, answer, translation], i) => {
        const open = active === i;
        return <div className="faq-item" key={ru}>
          <h3><button type="button" aria-expanded={open} aria-controls={"answer-"+i}
            onClick={() => setActive(open ? null : i)}>
            {en ? english : ru}<span aria-hidden="true"/>
          </button></h3>
          <div className="faq-answer" id={"answer-"+i} aria-hidden={!open}>
            <div><p>{en ? translation : answer}</p></div>
          </div>
        </div>;
      })}</div>
    </div>
  </section>;
}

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
        <a href="#app">{how}</a>
        <a href="#pricing">{pricing}</a>
        <a href="#faq">FAQ</a>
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
      {open && <nav onClick={() => toggle(false)}><a href="#app">{how}</a><a href="#pricing">{pricing}</a><a href="#faq">FAQ</a><a href="#channel-title">Telegram</a></nav>}
    </header>
    <section className="phone-intro" onClick={() => toggle(false)}>
      <h1>{en ? "Loved ones" : "Близкие"}<br/><em>{en ? "online" : "онлайн"}</em></h1>
      <div className="phone-story" aria-hidden="true">
        <img src="/assets/lumo-iso.svg" alt=""/>
        <HeroChat en={en}/>
        <img src="/assets/lumo-iso.svg" alt=""/>
      </div>
      <p>{en ? "We’ll set up your loved ones’ phones so you can stay in touch from abroad." : "Настроим смартфон вашим близким, чтобы вы оставались на связи даже из разных стран"}</p>
      <a href="#app">{how} <ArrowDown weight="bold" aria-hidden="true"/></a>
    </section>
  </>;
}

const periods = [1, 3, 6, 12].map((months, i) => ({months, discount:i * 10}));

export function NewUI({ language, setLanguage, plans, Reveal, Flag, CurrencyPrice }) {
  const [period, setPeriod] = useState(periods[0]);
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
        <nav><a href="#app">{how}</a><a href="#pricing">{pricing}</a><a href="#faq">FAQ</a></nav>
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
            <p>{en ? "We’ll set up your family’s phones in Russia and help with tech issues so you can stay in touch from abroad" : "Настроим смартфон вашим близким в России и поможем с техническими вопросами, чтобы вы оставались на связи из любой страны"}</p>
            <a href="#app">
              {how}
              <ArrowDown weight="bold" aria-hidden="true" />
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
        <Guide en={en} title={how} Reveal={Reveal} />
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
          <div className="periods" role="group" aria-label={en ? "Subscription length" : "Срок подписки"}>
            {periods.map(option => <button key={option.months} type="button"
              onClick={() => setPeriod(option)} aria-pressed={period === option}>
              {option.months} {en ? "mo" : "мес."}
              {option.discount > 0 && <span>−{option.discount}%</span>}
            </button>)}
          </div>
          {phone && <div className="plan-picker">{plans.map((plan,i) =>
            <button key={plan.name} aria-pressed={selected === i} onClick={() => select(i)}>{plan.name}</button>)}</div>}
          <div className="blue-grid">
            {(phone ? [plans[selected]] : plans).map((plan, i) => <Reveal key={phone ? "current" : plan.price} delay={i * 200}>
              <article className={plan.priority ? "family" : "personal"}>
                <h3>{plan.name}</h3>
                <div className="plan-art" aria-hidden="true">
                  {Array.from({ length: plan.people }, (_, n) => <img key={n} src="/assets/lumo-iso.svg" alt="" />)}
                </div>
                <CurrencyPrice value={plan.price} en={en} {...period}/>
                <div className="plan-limits">
                  <span>{plan.people === 1 ? (en ? "1 person" : "1 близкий") : (en ? "Up to 3 people" : "До 3 близких")}</span>
                  <span>{en ? `Up to ${plan.devices} devices` : `До ${plan.devices} устройств`}</span>
                </div>
                <ul>
                  {(en ? ["VPN installation, automatic renewal and setup", "Help with apps", "Video support"] : ["Установка, автопродление и настройка VPN", "Помощь с приложениями", "Поддержка по видеосвязи"]).map(feature =>
                    <li key={feature}><Check weight="bold"/>{feature}</li>)}
                  <li><Check weight="bold"/>{plan.priority ? (en ? "Priority queue" : "Приоритетная очередь") : (en ? "Standard queue" : "Обычная очередь")}</li>
                </ul>
                <a className="phone-connect" href={`mailto:hello@opora.example?subject=Lumo%20${plan.name}%20${period.months}%20mo`}>{en ? "Connect" : "Подключить"} <UserPlus/></a>
              </article>
            </Reveal>)}
          </div>
        </section>
        <FAQ en={en}/>
      </main>
      <Footer en={en} pricing={pricing} how={how} />
    </div>
  );
}
