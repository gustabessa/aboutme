import './PortfolioHero.css';
import ArrowDownward from '@mui/icons-material/ArrowDownward';
import portrait from '../../assets/portrait.webp';
import { linkedin } from '../../data/portfolioLinks';
import ExternalLink from './ExternalLink';

export default function PortfolioHero({ hero }) {
  return (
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
  );
}
