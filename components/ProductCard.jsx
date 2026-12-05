import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, MoveUpRight } from 'lucide-react'
import ProductVisual from './ProductVisual'
export default function ProductCard({ product }) {
  const [size, setSize] = useState(product.sizes[0])
  return <article className="product-card">
    <Link to={`/products/${product.id}`} className="product-card-image"><ProductVisual category={product.category}/><span className="card-arrow"><MoveUpRight size={18}/></span></Link>
    <div className="product-card-body">
      <div className="product-meta"><span>{product.series}</span><span>{product.model}</span></div>
      <Link to={`/products/${product.id}`} className="product-card-title">{product.name}</Link>
      <div className="card-specs"><span>{product.suction} suction</span><span>{product.motor} motor</span></div>
      <div className="card-bottom"><label className="size-select-label"><span>SIZE</span><select value={size} onChange={e => setSize(e.target.value)} aria-label={`Choose size for ${product.name}`}>{product.sizes.map(s => <option key={s}>{s}</option>)}</select></label><div className="price"><small>LISTED PRICE</small><strong>${product.prices[size]} <em>USD</em></strong></div></div>
      <Link to={`/products/${product.id}`} className="card-link">View details <ArrowUpRight size={16}/></Link>
    </div>
  </article>
}
