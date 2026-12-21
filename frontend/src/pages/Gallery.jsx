
import { useState } from 'react';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Gallery.css';

const galleryItems = [
  {
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85',
    title: 'THE TRAINING FLOOR',
    category: 'FACILITY',
    type: 'Facility',
  },
  {
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1000&q=85',
    title: 'PUSH YOUR LIMITS',
    category: 'STRENGTH',
    type: 'Training',
  },
  {
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85',
    title: 'BUILT THROUGH DISCIPLINE',
    category: 'FITNESS',
    type: 'Training',
  },
  {
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1000&q=85',
    title: 'TRAIN WITH PURPOSE',
    category: 'COACHING',
    type: 'Training',
  },
  {
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1000&q=85',
    title: 'STRENGTH IN MOTION',
    category: 'STRENGTH',
    type: 'Training',
  },
  {
    image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=1000&q=85',
    title: 'SPACE TO GET STRONGER',
    category: 'FACILITY',
    type: 'Facility',
  },
];

const filters = ['All', 'Training', 'Facility'];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.type === activeFilter);

  return (
    <main className="gallery-page">

      {/* HERO SECTION */}
      <section className="gallery-hero">
        <div className="container gallery-hero-content">
          <Reveal>
            <p className="section-label">INSIDE FITZONE</p>

            <h1>
              MORE THAN
              <span> A WORKOUT.</span>
            </h1>

            <p>
              Explore the environment, energy and people
              that make every FITZONE session count.
            </p>
          </Reveal>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="gallery-section section-padding">
        <div className="container">

          <Reveal>
            <div className="gallery-heading">
              <div>
                <p className="section-label">THE FITZONE EXPERIENCE</p>

                <h2 className="section-title">
                  BUILT FOR <span className="accent-text">PROGRESS.</span>
                </h2>
              </div>

              <p>
                Every corner has a purpose.
                Every session moves you forward.
              </p>
            </div>
          </Reveal>

          {/* GALLERY FILTERS */}
          <Reveal delay={0.1}>
            <div className="gallery-filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter
                      ? 'gallery-filter active'
                      : 'gallery-filter'
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </Reveal>

          {/* GALLERY IMAGES */}
          <div className="gallery-grid">
            {filteredItems.map((item, index) => (
              <Reveal
                key={item.title}
                delay={index * 0.1}
                duration={0.8}
              >
                <article className={`gallery-card gallery-card-${index + 1}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <div className="gallery-overlay">
                    <div>
                      <p>{item.category}</p>
                      <h3>{item.title}</h3>
                    </div>

                    <span className="gallery-icon">
                      <Maximize2 size={19} />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="gallery-note">
              Photography shown is illustrative and used for this website prototype.
            </p>
          </Reveal>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="gallery-cta section-padding">
        <div className="container gallery-cta-inner">
          <Reveal>
            <p className="section-label">
              YOUR TURN TO MAKE PROGRESS
            </p>

            <h2>
              DON'T JUST
              <span> WATCH THE JOURNEY.</span>
            </h2>

            <p>Become part of the FITZONE experience.</p>

            <Link to="/membership" className="primary-button">
              Explore Membership <ArrowUpRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
