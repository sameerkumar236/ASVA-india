import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, Wind, Gauge, Volume2, Zap } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductVisual from '../components/ProductVisual'
import { products } from '../data/products'
export default function ProductDetail() {
  const { id } = useParams()
  const product = products.find(p => p.id === id)
  if (!product) return <><Header/><main className="not-found"><span className="eyebrow">PRODUCT NOT FOUND</span><h1>That model isn't<br/><em>in this collection.</em></h1><Link to="/products" className="button button-dark">Back to products <ArrowUpRight size={17}/></Link></main><Footer/></>
  return <><Header/><main className="detail-page"><div className="detail-breadcrumb"><Link to="/products"><ArrowLeft size={15}/> All products</Link><span>/</span><span>{product.name}</span></div><section className="detail-layout"><div className="detail-visual-wrap"><ProductVisual category={product.category}/><span className="detail-image-note">PRODUCT IMAGE PLACEHOLDER · {product.model}</span></div><div className="detail-info"><span className="eyebrow">{product.series} / {product.model}</span><h1>{product.name}</h1><p className="detail-description">{product.description}</p><div className="detail-spec-grid"><div><Wind/><span>SUCTION</span><strong>{product.suction}</strong></div><div><Zap/><span>MOTOR</span><strong>{product.motor}</strong></div><div><Volume2/><span>NOISE</span><strong>{product.noise}</strong></div><div><Gauge/><span>AVAILABLE SIZES</span><strong>60 / 75 / 90 cm</strong></div></div><div className="detail-features"><span className="eyebrow">KEY FEATURES</span>{product.features.map(f => <p key={f}><Check size={16}/>{f}</p>)}</div><div className="price-table-wrap"><span className="eyebrow">LISTED PRICE · USD</span><table className="price-table"><thead><tr><th>SIZE</th><th>PRICE (USD)</th></tr></thead><tbody>{product.sizes.map(s => <tr key={s}><td>{s}</td><td>${product.prices[s]}</td></tr>)}</tbody></table></div><Link to={`/contact?product=${encodeURIComponent(product.name)}`} className="button button-dark detail-enquire">Enquire about this model <ArrowUpRight size={18}/></Link></div></section></main><Footer/></>
}
