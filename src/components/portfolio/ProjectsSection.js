import './ProjectsSection.css';
import fleetlogGarage from '../../assets/fleetlog/garage-desktop.webp';
import fleetlogCosts from '../../assets/fleetlog/costs-desktop.webp';
import fleetlogMobile from '../../assets/fleetlog/garage-mobile.webp';
import ExternalLink from './ExternalLink';

const fleetlogRepo = 'https://github.com/gustabessa/fleetlog';

const fleetlogScreens = [
  { id: 'garage', image: fleetlogGarage, width: 1440, height: 1040 },
  { id: 'costs', image: fleetlogCosts, width: 1440, height: 1040 },
  { id: 'mobile', image: fleetlogMobile, width: 390, height: 844 },
];

function FleetLogCaseStudy({ fleetlog }) {
  return (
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
  );
}

export default function ProjectsSection({ projects }) {
  const { fleetlog, clipzone, homelab } = projects;

  return (
    <section className="section" id="projetos" aria-labelledby="titulo-projetos">
      <h2 id="titulo-projetos">{projects.title}<span>.</span></h2>
      <FleetLogCaseStudy fleetlog={fleetlog} />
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
  );
}
