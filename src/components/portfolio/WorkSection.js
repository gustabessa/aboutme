import AccountTreeOutlined from '@mui/icons-material/AccountTreeOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import CloudOutlined from '@mui/icons-material/CloudOutlined';
import ExternalLink from './ExternalLink';

const credentialUrl = 'https://www.credly.com/badges/e51a3e68-e05b-452f-8268-f749959f56e8';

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

export default function WorkSection({ work }) {
  return (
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
  );
}
