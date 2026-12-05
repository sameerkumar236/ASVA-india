import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Gauge, ShieldCheck, Sparkles, Wind } from 'lucide-react'
import { products } from '../data/products'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductCard from '../components/ProductCard'
import SectionHeading from '../components/SectionHeading'
import ProductVisual from '../components/ProductVisual'

export default function Home() {
  return <><Header/><main>
    <section className="hero">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="hero-inner"><div className="hero-copy"><span className="eyebrow hero-eyebrow"><i/> KITCHEN VENTILATION, REIMAGINED</span><h1>Make room for<br/><em>better living.</em></h1><p>Bring clarity to the heart of your home with kitchen chimney solutions from ASVA INDIA.</p><div className="hero-actions"><Link to="/products" className="button button-gold">Explore our range <ArrowUpRight size={18}/></Link><Link to="/about" className="text-link light-link">Discover ASVA <ArrowUpRight size={16}/></Link></div><div className="hero-note"><span className="note-line"/> DESIGNED FOR THE EVERYDAY</div></div>
      <div className="hero-art"><div className="hero-art-top"><span>ASVA / COLLECTION 01</span><span>01 — 03</span></div><ProductVisual category="Curve"/><div className="hero-art-caption"><span>THE CURVE SERIES</span><strong>Form meets function.</strong></div><div className="hero-stamp">A<span>•</span></div></div></div>
      <a className="scroll-cue" href="#intro"><ArrowDown size={15}/> SCROLL TO EXPLORE</a>
    </section>
    <section className="intro-section section-pad" id="intro"><div className="intro-index">01 <span>/ WHO WE ARE</span></div><div className="intro-content"><SectionHeading eyebrow="THE ASVA APPROACH" title={<>A better kitchen<br/>starts with <em>better air.</em></>}/><div className="intro-bottom"><p>We believe the kitchen deserves more than just good looks. Explore a considered range of chimneys built around practical features, thoughtful design and everyday cooking.</p><Link to="/about" className="text-link">More about ASVA <ArrowUpRight size={16}/></Link></div></div></section>
    <section className="products-section section-pad"><div className="section-topline"><SectionHeading eyebrow="THE COLLECTION" title={<>Find your kind<br/>of <em>flow.</em></>} description="Explore the ASVA range and find a model that fits your kitchen."/><Link to="/products" className="text-link desktop-link">View all products <ArrowUpRight size={16}/></Link></div><div className="product-grid">{products.map(p => <ProductCard key={p.id} product={p}/>)}</div><Link to="/products" className="text-link mobile-all">View all products <ArrowUpRight size={16}/></Link></section>
    <section className="benefits-section section-pad"><div className="benefits-heading"><span className="eyebrow">MADE FOR YOUR SPACE</span><h2>Small details.<br/><em>Better everyday.</em></h2></div><div className="benefit-list"><div className="benefit-item"><span className="benefit-icon"><Wind/></span><div><h3>Airflow that works</h3><p>Explore models with listed suction capacities up to 1,800 m³/h.</p></div><span className="benefit-no">01</span></div><div className="benefit-item"><span className="benefit-icon"><Gauge/></span><div><h3>Options that fit</h3><p>Compare available 60 cm, 75 cm and 90 cm size options.</p></div><span className="benefit-no">02</span></div><div className="benefit-item"><span className="benefit-icon"><ShieldCheck/></span><div><h3>Thoughtful features</h3><p>Discover model-specific features such as motion sensors and filterless designs.</p></div><span className="benefit-no">03</span></div></div></section>
    <section className="cta-section"><div className="cta-decoration">A.</div><div><span className="eyebrow">LET'S FIND YOUR FIT</span><h2>Your kitchen.<br/><em>Your kind of flow.</em></h2><p>Tell us what you're looking for. Our team can help you explore the range.</p><Link to="/contact" className="button button-dark">Make an enquiry <ArrowUpRight size={18}/></Link></div></section>
  </main><Footer/></>
}
