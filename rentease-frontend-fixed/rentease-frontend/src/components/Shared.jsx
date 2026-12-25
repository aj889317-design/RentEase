import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { House, Menu, X, Search, MapPin, Heart, BedDouble, Bath, MoveUpRight, ArrowRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export function Navbar({ dashboard = false }) {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="container nav-inner">
    <Link to="/" className="brand"><span className="brand-mark"><House size={21}/></span><span>Rent<span>Ease</span></span></Link>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      <NavLink to="/" end onClick={() => setOpen(false)}>Home</NavLink>
      <NavLink to="/properties" onClick={() => setOpen(false)}>Properties</NavLink>
      <a href="/#how-it-works" onClick={() => setOpen(false)}>How it works</a>
      <a href="/#about" onClick={() => setOpen(false)}>About</a>
    </nav>
    <div className="nav-actions"><Link className="login-link" to="/login">Log in</Link><Link className="btn btn-primary btn-small" to="/add-property">List your property <ArrowRight size={15}/></Link></div>
  </div></header>;
}

export function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-grid">
    <div className="footer-brand"><Link to="/" className="brand brand-light"><span className="brand-mark"><House size={21}/></span><span>Rent<span>Ease</span></span></Link><p>Making it easier to find a place you can call home. Discover rentals with clarity and confidence.</p></div>
    <div><h4>Explore</h4><Link to="/">Home</Link><Link to="/properties">Browse properties</Link><a href="/#how-it-works">How it works</a></div>
    <div><h4>For owners</h4><Link to="/add-property">List a property</Link><Link to="/owner">Owner dashboard</Link><Link to="/login">Sign in</Link></div>
    <div><h4>Support</h4><a href="mailto:hello@rentease.example">Contact us</a><a href="#faqs">FAQs</a><a href="#privacy">Privacy policy</a></div>
  </div><div className="footer-bottom"><span>© 2026 RentEase. All rights reserved.</span><span>Designed to make renting easier.</span></div></div></footer>;
}

export function PageShell({ children, footer = true }) { return <><Navbar/><main>{children}</main>{footer && <Footer/>}</>; }

export function SectionHeading({ eyebrow, title, description, action }) { return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2>{description && <p>{description}</p>}</div>{action}</div>; }

export function PropertyCard({ property, favoriteIds = [], onFavorite }) {
  const saved = favoriteIds.includes(property.id);
  return <article className="property-card"><div className="property-image-wrap"><Link to={`/properties/${property.id}`}><img src={property.image} alt={property.title}/></Link>{property.tag && <span className="image-tag">{property.tag}</span>}<button className={`favorite-btn ${saved ? 'saved' : ''}`} aria-label="Save property" onClick={() => onFavorite?.(property.id)}><Heart size={18} fill={saved ? 'currentColor' : 'none'}/></button></div>
    <div className="property-card-body"><div className="property-card-top"><span className="property-type">{property.type}</span><span className="verified"><ShieldCheck size={13}/> Listed</span></div><Link to={`/properties/${property.id}`} className="property-title">{property.title}</Link><div className="property-location"><MapPin size={14}/>{property.location}</div><div className="property-card-meta"><span><BedDouble size={15}/>{property.beds} beds</span><span><Bath size={15}/>{property.baths} baths</span><span>{property.area} sq.ft.</span></div><div className="property-card-bottom"><div><strong>₹{property.rent.toLocaleString('en-IN')}</strong><small>/ month</small></div><Link to={`/properties/${property.id}`} className="round-arrow" aria-label="View property"><MoveUpRight size={17}/></Link></div></div>
  </article>;
}

export function SearchPanel({ onSearch, compact = false }) {
  const [location, setLocation] = useState(''); const [type, setType] = useState('Any property'); const [budget, setBudget] = useState('Any budget');
  function submit(e) { e.preventDefault(); onSearch?.({ location, type, budget }); }
  return <form className={`search-panel ${compact ? 'search-compact' : ''}`} onSubmit={submit}>
    <label className="search-field"><span>Location</span><div><MapPin size={18}/><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City, neighbourhood..."/></div></label>
    <label className="search-field"><span>Property type</span><div><House size={18}/><select value={type} onChange={e=>setType(e.target.value)}><option>Any property</option><option>Apartment</option><option>Independent House</option><option>Villa</option><option>Room</option></select></div></label>
    <label className="search-field"><span>Monthly budget</span><div><span className="rupee-symbol">₹</span><select value={budget} onChange={e=>setBudget(e.target.value)}><option>Any budget</option><option>Under ₹10,000</option><option>₹10,000–₹20,000</option><option>₹20,000–₹30,000</option><option>Above ₹30,000</option></select></div></label>
    <button className="btn btn-primary search-submit" type="submit"><Search size={18}/> Search homes</button>
  </form>;
}
