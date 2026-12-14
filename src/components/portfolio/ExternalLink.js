import NorthEast from '@mui/icons-material/NorthEast';

export default function ExternalLink({ href, children }) {
  return <a className="external-link" href={href}>{children} <NorthEast aria-hidden="true" /></a>;
}
