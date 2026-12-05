import { Link } from 'react-router-dom'
import { ArrowUpRight, MapPin } from 'lucide-react'
import Logo from './Logo'
export default function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div><Logo light/><p className="footer-intro">Thoughtful kitchen ventilation, designed around the heart of your home.</p></div>
      <div className="footer-links"><span className="eyebrow">EXPLORE</span><Link to="/products">Our products</Link><Link to="/about">About ASVA</Link><Link to="/contact">Contact us</Link></div>
      <div className="footer-location"><span className="eyebrow">FIND US</span><p><MapPin size={17}/> Barhi, Sonipat, Haryana, India</p><Link to="/contact" className="footer-enquire">Start an enquiry <ArrowUpRight size={16}/></Link></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} ASVA INDIA LLP</span><span>Product details and listed prices are shown as provided.</span></div>
  </footer>
}
