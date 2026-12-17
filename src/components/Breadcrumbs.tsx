import { Link } from 'react-router-dom'

export function Breadcrumbs({ trail }: { trail: { to?: string; label: string }[] }) {
  return (
    <nav className="crumbs container" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
        {trail.map((t, i) => (
          <li key={i} aria-current={i === trail.length - 1 ? 'page' : undefined}>
            {t.to ? <Link to={t.to}>{t.label}</Link> : t.label}
          </li>
        ))}
      </ol>
    </nav>
  )
}