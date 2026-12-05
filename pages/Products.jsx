import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import { products, categories } from '../data/products'
export default function Products() {
  const [active, setActive] = useState('All')
  const filtered = useMemo(() => active === 'All' ? products : products.filter(p => p.category === active), [active])
  return <><Header/><main className="page-main"><section className="page-hero"><div className="page-hero-inner"><span className="eyebrow">THE ASVA COLLECTION / 01</span><h1>Made to move<br/><em>with your kitchen.</em></h1><p>Explore the range. Compare the details. Find the right fit for your space.</p></div><div className="page-hero-number">03 <span>MODELS</span></div></section>
    <section className="catalogue-section section-pad"><div className="catalogue-toolbar"><div><span className="eyebrow">BROWSE THE RANGE</span><p>{filtered.length} {filtered.length === 1 ? 'model' : 'models'} to explore</p></div><div className="filter-group" role="group" aria-label="Filter products by category">{categories.map(c => <button key={c} className={active === c ? 'filter-active' : ''} onClick={() => setActive(c)} aria-pressed={active === c}>{c}</button>)}</div></div>
      <div className="product-grid catalogue-grid">{filtered.map(p => <ProductCard key={p.id} product={p}/>)}</div><div className="catalogue-note">All listed prices are shown in USD, as provided in the assessment price list. No conversion, taxes or shipping assumptions have been added.</div></section>
    <section className="catalogue-help"><span className="eyebrow">NEED A LITTLE HELP?</span><h2>Not sure which one<br/><em>is right for you?</em></h2><Link to="/contact" className="text-link">Talk to our team <ArrowUpRight size={16}/></Link></section>
  </main><Footer/></>
}
