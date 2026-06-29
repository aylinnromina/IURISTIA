import { Link } from 'react-router-dom'

export function LogoIuristia() {
  return <Link className="logo-iuristia" to="/" aria-label="IURISTIA, página de inicio">
    <img src="/logo.png" alt="IURISTIA · Crece · Trasciende" />
  </Link>
}
