import { Link } from 'react-router-dom'
export default function Logo({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`} aria-label="ASVA India home">
    <span className="brand-mark">A<span>.</span></span>
    <span className="brand-copy"><strong>ASVA</strong><small>INDIA</small></span>
  </Link>
}
