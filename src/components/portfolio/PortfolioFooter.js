import { email, github, linkedin } from '../../data/portfolioLinks';
import ExternalLink from './ExternalLink';

export default function PortfolioFooter({ footer, footerRef }) {
  return (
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
  );
}
