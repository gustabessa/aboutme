import './PortfolioHeader.css';
import NorthEast from '@mui/icons-material/NorthEast';

export default function PortfolioHeader({ nav, language, chooseLanguage }) {
  return (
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
  );
}
