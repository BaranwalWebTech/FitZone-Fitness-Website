
import { useState } from 'react';
import {
  ArrowUpRight,
  Dumbbell,
  HeartPulse,
  Users,
  Activity,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Programs.css';

const categories = [
  'All Programs',
  'Strength',
  'Cardio',
  'Personal Training',
];

const programs = [
  {
    id: 1,
    name: 'Strength Training',
    category: 'Strength',
    description: 'Build muscle, develop strength and improve your overall performance.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
    icon: Dumbbell,
    level: 'All Levels',
  },
  {
    id: 2,
    name: 'Personal Training',
    category: 'Personal Training',
    description: 'Get individual attention and a training routine built around your goals.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85',
    icon: Users,
    level: 'Customized',
  },
  {
    id: 3,
    name: 'Cardio Fitness',
    category: 'Cardio',
    description: 'Improve stamina, endurance and cardiovascular fitness.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85',
    icon: HeartPulse,
    level: 'All Levels',
  },
  {
    id: 4,
    name: 'Functional Training',
    category: 'Strength',
    description: 'Improve balance, mobility and strength through practical movements.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
    icon: Activity,
    level: 'Intermediate',
  },
  {
    id: 5,
    name: 'HIIT Workout',
    category: 'Cardio',
    description: 'Challenge yourself with energetic interval-based workouts.',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=900&q=85',
    icon: Zap,
    level: 'Intermediate',
  },
  {
    id: 6,
    name: 'Fitness Coaching',
    category: 'Personal Training',
    description: 'Get guidance, motivation and support throughout your fitness journey.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=85',
    icon: Users,
    level: 'Customized',
  },
];

export default function Programs() {
  const [activeCategory, setActiveCategory] = useState('All Programs');

  const filteredPrograms = activeCategory === 'All Programs'
    ? programs
    : programs.filter((program) => program.category === activeCategory);

  return (
    <main className="programs-page">

      {/* HERO SECTION */}
      <section className="programs-hero">
        <div className="container programs-hero-content">
          <Reveal>
            <p className="section-label">TRAIN WITH PURPOSE</p>

            <h1>
              FIND YOUR <span>STRENGTH.</span>
            </h1>

            <p>
              Explore training experiences designed to help you move better,
              feel stronger and achieve more.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ALL PROGRAMS SECTION */}
      <section className="all-programs section-padding">
        <div className="container">

          <Reveal>
            <div className="all-programs-heading">
              <div>
                <p className="section-label">EXPLORE FITZONE</p>

                <h2 className="section-title">
                  OUR TRAINING <span className="accent-text">PROGRAMS.</span>
                </h2>
              </div>

              <p>Choose a training style that matches your goals.</p>
            </div>
          </Reveal>

          {/* CATEGORY FILTERS */}
          <Reveal delay={0.1}>
            <div className="program-filters">
              {categories.map((category) => (
                <button
                  key={category}
                  className={
                    activeCategory === category
                      ? 'filter-button active'
                      : 'filter-button'
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>

          {/* PROGRAM CARDS */}
          <div className="all-programs-grid">
            {filteredPrograms.map(
              ({ id, name, description, image, icon: Icon, level }, index) => (
                <Reveal
                  key={id}
                  delay={index * 0.12}
                  duration={0.7}
                >
                  <article className="all-program-card">
                    <div className="all-program-image">
                      <img src={image} alt={name} loading="lazy" />
                      <span>{level}</span>
                    </div>

                    <div className="all-program-content">
                      <Icon size={25} />

                      <h3>{name}</h3>

                      <p>{description}</p>

                      <Link to="/membership">
                        Get Started <ArrowUpRight size={17} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            )}
          </div>

          {filteredPrograms.length === 0 && (
            <p className="no-programs">No programs found.</p>
          )}

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="programs-cta section-padding">
        <div className="container programs-cta-inner">

          <Reveal direction="left">
            <div>
              <p className="section-label">READY TO BEGIN?</p>

              <h2 className="section-title">
                YOUR NEXT LEVEL <span className="accent-text">STARTS HERE.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <Link to="/membership" className="primary-button">
              Explore Membership <ArrowUpRight size={17} />
            </Link>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
