import React, { useState } from 'react';
import './HomePage.css';

const menuItems = [
  { emoji: '☕', name: 'Espresso', desc: 'Bold & intense single shot', price: 'Rs.1050' },
  { emoji: '🥛', name: 'Flat White', desc: 'Velvety smooth microfoam', price: 'Rs.1250' },
  { emoji: '🧊', name: 'Cold Brew', desc: '18-hour slow-steeped blend', price: 'Rs.1500' },
  { emoji: '🍪', name: 'Latte Art', desc: 'Rosette poured with love', price: 'Rs.1800' },
  { emoji: '🫖', name: 'Pour Over', desc: 'Hand-crafted single origin', price: 'Rs.2000' },
  { emoji: '🍫', name: 'Mocha', desc: 'Rich chocolate espresso', price: 'Rs.2200' },
];

const testimonials = [
  { name: 'Sachini K.', text: 'The best latte I have ever had. The atmosphere is just perfect for working.', stars: 5 },
  { name: 'Gihan T.', text: 'Their cold brew is life-changing. I come here every single morning!', stars: 5 },
  { name: 'Tharindu S.', text: 'Cozy, warm, and the baristas truly care about craft. My favourite spot.', stars: 5 },
];

export default function HomePage() {
  const [activeMenu, setActiveMenu] = useState('All');
  const categories = ['All', 'Hot', 'Cold', 'Specialty'];

  return (
    <div className="page">

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="navbar__logo">
          <span className="logo-icon">☕</span>
          <span className="logo-text">Brewed <span>Haven</span></span>
        </div>
        <ul className="navbar__links">
          <li><a href="#menu">Menu</a></li>
          <li><a href="#story">Our Story</a></li>
          <li><a href="#testimonials">Reviews</a></li>
          <li><a href="#visit" className="btn btn--primary btn--sm">Visit Us</a></li>
        </ul>
      </nav>

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__overlay" />
        <img src="/coffee-hero.png" alt="Cozy coffee shop interior" className="hero__bg" />
        <div className="hero__content">
          <p className="hero__eyebrow">Est. 2018 · Artisan Roasters</p>
          <h1 className="hero__title">
            Where Every Sip <br />Tells a <span className="accent">Story</span>
          </h1>
          <p className="hero__subtitle">
            Hand-crafted coffee, sourced from the world's finest origins,<br />
            brewed with passion in the heart of the city.
          </p>
          <div className="hero__actions">
            <a href="#menu" className="btn btn--primary">Explore Menu</a>
            <a href="#story" className="btn btn--outline-light">Our Story →</a>
          </div>
        </div>
        <div className="hero__scroll-hint">↓ Scroll to discover</div>
      </section>

      {/* ── Stats Bar ── */}
      <div className="stats-bar">
        {[['12+', 'Origins Sourced'], ['50k+', 'Happy Customers'], ['8', 'Awards Won'], ['100%', 'Organic Beans']].map(([num, label]) => (
          <div className="stat" key={label}>
            <strong>{num}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {/* ── Menu ── */}
      <section id="menu" className="menu-section">
        <p className="section__eyebrow">What We Brew</p>
        <h2 className="section__title">Our Signature Menu</h2>
        <div className="menu__filters">
          {categories.map(c => (
            <button
              key={c}
              className={`filter-btn ${activeMenu === c ? 'filter-btn--active' : ''}`}
              onClick={() => setActiveMenu(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="menu__grid">
          {menuItems.map(item => (
            <div className="menu-card" key={item.name}>
              <div className="menu-card__icon">{item.emoji}</div>
              <div className="menu-card__info">
                <h3>{item.name}</h3>
                <p>{item.desc}</p>
              </div>
              <span className="menu-card__price">{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Story ── */}
      <section id="story" className="story-section">
        <div className="story__text">
          <p className="section__eyebrow">Our Story</p>
          <h2 className="section__title" style={{ textAlign: 'left' }}>More Than<br />Just Coffee</h2>
          <p className="story__body">
            Founded in 2018, Brewed Haven started as a small cart in a farmer's market.
            Today, we're a beloved neighbourhood roastery known for our commitment to sustainable
            sourcing, precision brewing, and creating a space where community thrives.
          </p>
          <p className="story__body">
            Every bean is hand-selected, every cup is crafted with intention.
            We believe great coffee has the power to bring people together.
          </p>
          <a href="#visit" className="btn btn--primary" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
            Find Our Shop
          </a>
        </div>
        <div className="story__visual">
          <div className="story__card story__card--1">
            <span>🫘</span>
            <p>Single-origin beans from <strong>Ethiopia, Colombia & Indonesia</strong></p>
          </div>
          <div className="story__card story__card--2">
            <span>🔥</span>
            <p>Small-batch roasted <strong>fresh every morning</strong></p>
          </div>
          <div className="story__card story__card--3">
            <span>🌱</span>
            <p>Committed to <strong>fair-trade & sustainable</strong> practices</p>
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section id="testimonials" className="testimonials-section">
        <p className="section__eyebrow">What Guests Say</p>
        <h2 className="section__title">Loved by Coffee Lovers</h2>
        <div className="testimonials__grid">
          {testimonials.map(t => (
            <div className="testimonial-card" key={t.name}>
              <div className="testimonial-card__stars">{'★'.repeat(t.stars)}</div>
              <p className="testimonial-card__text">"{t.text}"</p>
              <div className="testimonial-card__author">— {t.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Visit ── */}
      <section id="visit" className="visit-section">
        <div className="visit__content">
          <p className="section__eyebrow" style={{ color: '#c9a96e' }}>Come See Us</p>
          <h2 className="section__title" style={{ color: '#fff' }}>We're Open Daily</h2>
          <div className="visit__details">
            <div>
              <h4>📍 Address</h4>
              <p>No.42, School Lane, Kuruwita,<br />Ratnapura Sabaragamuwa 70000</p>
            </div>
            <div>
              <h4>🕐 Hours</h4>
              <p>Mon – Fri: 7am – 8pm<br />Sat – Sun: 8am – 9pm</p>
            </div>
            <div>
              <h4>📞 Contact</h4>
              <p>+94 77 666 66661<br />hello@brewedhaven.com</p>
            </div>
          </div>
          <a href="mailto:hello@brewedhaven.com" className="btn btn--primary btn--lg" style={{ marginTop: '2rem' }}>
            Reserve a Table
          </a>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer">
        <div className="footer__brand">
          <span>☕</span>
          <strong>Brewed Haven</strong>
        </div>
        <p>© 2026 Brewed Haven. Crafted with ❤️ and a lot of caffeine.</p>
        <div className="footer__links">
          <a href="#">Instagram</a>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>
      </footer>

    </div>
  );
}
