import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import NorthEast from '@mui/icons-material/NorthEast';
import ArrowDownward from '@mui/icons-material/ArrowDownward';
import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import CloudOutlined from '@mui/icons-material/CloudOutlined';
import portrait from '../assets/portrait.webp';
import fleetlogGarage from '../assets/fleetlog/garage-desktop.webp';
import fleetlogCosts from '../assets/fleetlog/costs-desktop.webp';
import fleetlogMobile from '../assets/fleetlog/garage-mobile.webp';
import portfolioCopy from '../data/portfolioCopy';

const linkedin = 'https://br.linkedin.com/in/gustabessa';
const github = 'https://github.com/gustabessa';
const email = 'mailto:gustavowbessa@gmail.com';
const fleetlogRepo = 'https://github.com/gustabessa/fleetlog';
const credentialUrl = 'https://www.credly.com/badges/e51a3e68-e05b-452f-8268-f749959f56e8';

const fleetlogScreens = [
  { id: 'garage', image: fleetlogGarage, width: 1440, height: 1040 },
  { id: 'costs', image: fleetlogCosts, width: 1440, height: 1040 },
  { id: 'mobile', image: fleetlogMobile, width: 390, height: 844 },
];

const areas = [
  { id: 'leadership', Icon: AccountTreeOutlined },
  { id: 'agents', Icon: AutoAwesomeOutlined },
  { id: 'cloud', Icon: CloudOutlined, href: credentialUrl },
];

const stack = [
  'JavaScript',
  'TypeScript',
  'Node.js',
  'NestJS',
  'Angular',
  'React',
  'Vue.js',
  'React Native',
  'Flutter',
  'Java',
  'Spring Boot',
  'Rust',
  'PostgreSQL',
  'Amazon Web Services (AWS)',
  'Microsoft Azure',
  'GitHub Actions (CI/CD)',
];

function getLanguage() {
  return new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'pt';
}

function formatCurrentTenure(startYear, startMonth, locale) {
  const dateParts = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'numeric',
    timeZone: 'America/Sao_Paulo',
  }).formatToParts(new Date());
  const year = Number(dateParts.find(part => part.type === 'year').value);
  const month = Number(dateParts.find(part => part.type === 'month').value);

  const totalMonths = (year - startYear) * 12 + month - startMonth;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [new Intl.NumberFormat(locale, { style: 'unit', unit: 'year', unitDisplay: 'long' }).format(years)];
  if (months) {
    duration.push(new Intl.NumberFormat(locale, { style: 'unit', unit: 'month', unitDisplay: 'long' }).format(months));
  }
  return new Intl.ListFormat(locale).format(duration);
}

function ExternalLink({ href, children }) {
  return <a className="external-link" href={href}>{children} <NorthEast aria-hidden="true" /></a>;
}

export default function Home() {
  const [language, setLanguage] = useState(getLanguage);
  const previousLanguage = useRef(language);
  const mainRef = useRef(null);
  const footerRef = useRef(null);
  const copy = portfolioCopy[language];
  const { nav, hero, work, career, projects, footer } = copy;
  const { fleetlog, clipzone, homelab } = projects;

  useEffect(() => {
    function syncLanguage() {
      setLanguage(getLanguage());
    }
    window.addEventListener('popstate', syncLanguage);
    return () => window.removeEventListener('popstate', syncLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = copy.locale;
    document.title = copy.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description);
  }, [copy]);

  useLayoutEffect(() => {
    if (previousLanguage.current === language) return;
    previousLanguage.current = language;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animations = [mainRef.current, footerRef.current].map(element =>
      element.animate([{ opacity: 0.55 }, { opacity: 1 }], { duration: 220, easing: 'ease-out' })
    );
    return () => animations.forEach(animation => animation.cancel());
  }, [language]);

  function chooseLanguage(nextLanguage) {
    if (nextLanguage === language) return;

    const url = new URL(window.location.href);
    if (nextLanguage === 'en') {
      url.searchParams.set('lang', 'en');
    } else {
      url.searchParams.delete('lang');
    }
    window.history.pushState(null, '', url);
    setLanguage(nextLanguage);
  }

  return (
    <>
      <header className="site-header">
        <div className="shell header-inner">
          <a href="#inicio" className="brand" aria-label={nav.home}>gusta<span>bessa</span></a>
          <nav aria-label={nav.label}>
            <a href="#atuacao">{nav.work}</a>
            <a href="#trajetoria">{nav.career}</a>
            <a href="#projetos">{nav.projects}</a>
            <a className="header-contact" href="#contato">{nav.contact} <NorthEast aria-hidden="true" /></a>
          </nav>
          <div className="language-switch" data-language={language} role="group" aria-label={nav.language}>
            <button type="button" lang="pt-BR" aria-label="Português" aria-pressed={language === 'pt'} onClick={() => chooseLanguage('pt')}>PT</button>
            <button type="button" lang="en" aria-label="English" aria-pressed={language === 'en'} onClick={() => chooseLanguage('en')}>EN</button>
          </div>
        </div>
      </header>

      <main id="inicio" className="shell" ref={mainRef}>
        <section className="hero" aria-labelledby="nome">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Tech Lead · Grão Direto</p>
            <h1 id="nome">Gustavo<br /> Bessa<span>.</span></h1>
            <p className="hero-description">{hero.description}</p>
            <div className="actions">
              <a className="primary" href="#atuacao">{hero.action} <ArrowDownward aria-hidden="true" /></a>
              <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
            </div>
          </div>
          <figure className="portrait">
            <img src={portrait} alt={hero.portraitAlt} />
            <figcaption>{hero.location}</figcaption>
          </figure>
        </section>

        <section className="section" id="atuacao" aria-labelledby="titulo-atuacao">
          <h2 id="titulo-atuacao">{work.title}<span>.</span></h2>
          <div className="area-grid">
            {areas.map(({ id, Icon, href }) => (
              <article className="area" key={id}>
                <Icon aria-hidden="true" />
                <h3>{work[id].title}</h3>
                <p>{work[id].description}</p>
                {href && <ExternalLink href={href}>{work.credential}</ExternalLink>}
              </article>
            ))}
          </div>
          <div className="stack">
            <h3>{work.stack}</h3>
            <ul>
              {stack.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </section>

        <section className="section trajectory" id="trajetoria" aria-labelledby="titulo-trajetoria">
          <h2 id="titulo-trajetoria">{career.title}<span>.</span></h2>
          <div>
            <article className="job">
              <p className="eyebrow">{formatCurrentTenure(2022, 2, copy.locale)} · 2022 — {career.present}</p>
              <h3>Grão Direto</h3>
              <p>{career.graoDireto}</p>
              <ul className="job-areas">
                <li>
                  <h4>AgFintech</h4>
                  <p>{career.agfintech}</p>
                </li>
                <li>
                  <h4>{career.grainTrading.title}</h4>
                  <p>{career.grainTrading.description}</p>
                </li>
                <li>
                  <h4>{career.whatsapp.title}</h4>
                  <p>{career.whatsapp.description}</p>
                </li>
              </ul>
            </article>
            <article className="job">
              <p className="eyebrow">{career.mduTenure} · 2020 — 2022</p>
              <h3>M-DU Tecnologia</h3>
              <p>{career.mdu}</p>
            </article>
            <article className="job">
              <p className="eyebrow">{career.iftmTenure} · 2019 — 2021</p>
              <h3>IFTM</h3>
              <p>{career.iftm}</p>
            </article>
          </div>
        </section>

        <section className="section" id="projetos" aria-labelledby="titulo-projetos">
          <h2 id="titulo-projetos">{projects.title}<span>.</span></h2>
          <article className="fleetlog" aria-labelledby="titulo-fleetlog">
            <header className="fleetlog-intro">
              <div>
                <p className="eyebrow">Open source · Homelab</p>
                <h3 id="titulo-fleetlog">FleetLog</h3>
              </div>
              <div>
                <p>{fleetlog.description}</p>
                <div className="actions">
                  <ExternalLink href={fleetlogRepo}>{fleetlog.source}</ExternalLink>
                  <ExternalLink href={`${fleetlogRepo}/blob/main/docs/self-hosting.md`}>{fleetlog.guide}</ExternalLink>
                </div>
              </div>
            </header>

            <p className="fleetlog-screens-hint">{fleetlog.swipe}</p>
            <div className="fleetlog-screens">
              {fleetlogScreens.map(({ id, image, width, height }) => {
                const label = fleetlog.screenshots[id];
                return (
                  <figure key={id}>
                    <a href={image} aria-label={`${fleetlog.openScreenshot}: ${label}`}>
                      <img src={image} alt={`${label} · ${fleetlog.demoData}`} width={width} height={height} loading="lazy" />
                    </a>
                    <figcaption>{label}</figcaption>
                  </figure>
                );
              })}
            </div>

            <div className="fleetlog-details">
              <div>
                <h4>{fleetlog.stackTitle}</h4>
                <p>{fleetlog.stack}</p>
              </div>
              <div>
                <h4>{fleetlog.deploymentTitle}</h4>
                <p>{fleetlog.deployment}</p>
              </div>
            </div>
          </article>
          <article className="area project-concept" aria-labelledby="titulo-clipzone">
            <p className="eyebrow">Work in progress</p>
            <h3 id="titulo-clipzone">ClipZone</h3>
            <p>{clipzone.description}</p>
            <p>{clipzone.plan}</p>
          </article>
          <article className="area project-concept" id="homelab" aria-labelledby="titulo-homelab">
            <h3 id="titulo-homelab">Homelab</h3>
            <p>{homelab.description}</p>
            <div className="project-details">
              <section className="homelab-node" aria-labelledby="homelab-aplicacoes">
                <p className="eyebrow">{homelab.running}</p>
                <h4 id="homelab-aplicacoes">{homelab.appsTitle}</h4>
                <p>{homelab.apps} <a href="#titulo-fleetlog">FleetLog</a>.</p>
              </section>
              <section className="homelab-node homelab-node-planned" aria-labelledby="homelab-ia">
                <p className="eyebrow">{homelab.planned}</p>
                <h4 id="homelab-ia">{homelab.aiTitle}</h4>
                <p>{homelab.ai}</p>
              </section>
            </div>
          </article>
        </section>
      </main>

      <footer id="contato" ref={footerRef}>
        <div className="shell footer-inner">
          <h2>{footer.title}<span>{footer.punctuation}</span></h2>
          <div className="actions">
            <ExternalLink href={email}>{footer.email}</ExternalLink>
            <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={github}>GitHub</ExternalLink>
          </div>
        </div>
      </footer>
    </>
  );
}
