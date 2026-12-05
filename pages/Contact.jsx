import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2, MapPin, Send } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { products } from '../data/products'
const initial = { name: '', phone: '', email: '', product: '', message: '' }
export default function Contact() {
  const [params] = useSearchParams()
  const [form, setForm] = useState({ ...initial, product: params.get('product') || '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const update = e => { setForm({ ...form, [e.target.name]: e.target.value }); setErrors({ ...errors, [e.target.name]: '' }) }
  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.phone.trim()) next.phone = 'Please enter your phone number.'
    else if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.'
    if (!form.email.trim()) next.email = 'Please enter your email address.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.'
    if (!form.product) next.product = 'Please choose a product of interest.'
    if (!form.message.trim()) next.message = 'Please add a short message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }
  const submit = e => { e.preventDefault(); if (!validate()) return; setSubmitted(true); setForm(initial); }
  return <><Header/><main className="page-main"><section className="page-hero contact-hero"><div className="page-hero-inner"><span className="eyebrow">LET'S TALK / 03</span><h1>Good things<br/>start with <em>hello.</em></h1><p>Have a question about a model or need help choosing? Send us an enquiry.</p></div><div className="contact-mark"><Send/></div></section><section className="contact-layout section-pad"><div className="contact-side"><span className="eyebrow">GET IN TOUCH</span><h2>We're here<br/>to help you<br/><em>find your fit.</em></h2><div className="contact-detail"><MapPin/><div><span>OUR LOCATION</span><p>Barhi, Sonipat,<br/>Haryana, India</p></div></div><div className="contact-detail"><ArrowUpRight/><div><span>PRODUCT RANGE</span><p>Curve · Pyramid · BLDC</p></div></div></div><div className="contact-form-wrap">{submitted ? <div className="success-panel" role="status"><CheckCircle2 size={38}/><span className="eyebrow">ENQUIRY READY</span><h2>Thanks for<br/><em>reaching out.</em></h2><p>Your details passed the form validation. This demo does not send data to a server yet; connect the submit handler to your enquiry API to receive submissions.</p><button className="button button-dark" onClick={() => setSubmitted(false)}>Send another enquiry <ArrowUpRight size={17}/></button></div> : <form className="enquiry-form" onSubmit={submit} noValidate><div className="form-heading"><span className="eyebrow">THE ENQUIRY FORM</span><p>Fields marked with * are required.</p></div><div className="form-row"><div className="form-field"><label htmlFor="name">Your name *</label><input id="name" name="name" value={form.name} onChange={update} placeholder="Enter your name" aria-invalid={!!errors.name}/>{errors.name && <small className="field-error">{errors.name}</small>}</div><div className="form-field"><label htmlFor="phone">Phone number *</label><input id="phone" name="phone" value={form.phone} onChange={update} placeholder="+91 00000 00000" aria-invalid={!!errors.phone}/>{errors.phone && <small className="field-error">{errors.phone}</small>}</div></div><div className="form-field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" aria-invalid={!!errors.email}/>{errors.email && <small className="field-error">{errors.email}</small>}</div><div className="form-field"><label htmlFor="product">Product of interest *</label><select id="product" name="product" value={form.product} onChange={update} aria-invalid={!!errors.product}><option value="">Select a model</option>{products.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}</select>{errors.product && <small className="field-error">{errors.product}</small>}</div><div className="form-field"><label htmlFor="message">Your message *</label><textarea id="message" name="message" rows="4" value={form.message} onChange={update} placeholder="Tell us a little about what you need..." aria-invalid={!!errors.message}/>{errors.message && <small className="field-error">{errors.message}</small>}</div><button className="button button-dark submit-button" type="submit">Submit enquiry <ArrowUpRight size={18}/></button><p className="form-disclaimer">Demo form: submissions are validated in the browser and are not stored or sent.</p></form>}</div></section></main><Footer/></>
}
