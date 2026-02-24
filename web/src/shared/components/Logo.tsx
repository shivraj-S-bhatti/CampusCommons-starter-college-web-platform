import { Link } from 'react-router-dom'
import logoPlaceholder from '@/assets/logo-placeholder.png'

interface LogoProps {
  title?: string
}

export default function Logo({ title = 'CampusCommons Starter' }: LogoProps) {
  return (
    <Link to="/" className="flex items-center gap-2 min-w-0">
      <img
        src={logoPlaceholder}
        alt="CampusCommons logo"
        className="h-8 w-8 rounded object-cover border border-border"
      />
      <span className="font-semibold tracking-tight truncate">{title}</span>
    </Link>
  )
}
