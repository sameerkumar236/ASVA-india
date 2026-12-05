import { Wind } from 'lucide-react'
export default function ProductVisual({ category = 'Curve', compact = false }) {
  return <div className={`product-visual visual-${category.toLowerCase()} ${compact ? 'visual-compact' : ''}`} aria-label={`${category} chimney product image placeholder`} role="img">
    <div className="visual-glow"/><div className="chimney-art"><div className="chimney-flue"/><div className="chimney-canopy"><span/></div><div className="chimney-controls"/></div>
    <span className="visual-label"><Wind size={13}/> Product image placeholder</span>
  </div>
}
