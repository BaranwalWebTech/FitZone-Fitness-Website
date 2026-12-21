
import {
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Dumbbell,
  Star,
  Users,
  Zap,
  HeartPulse,
  Activity,
} from 'lucide-react';

import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Home.css';

const stats = [
  { icon: Users, value: '5K+', label: 'Happy Members' },
  { icon: Star, value: '4.9', label: 'Member Rating' },
  { icon: Dumbbell, value: '50+', label: 'Workout Programs' },
  { icon: Clock3, value: '24/7', label: 'Open Hours' },
];

const programs = [
  {
    number: '01',
    name: 'Strength Training',
    description: 'Build strength, improve endurance and push your limits.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85',
    icon: Dumbbell,
  },
  {
    number: '02',
    name: 'Personal Training',
    description: 'Get expert guidance and a plan built around your goals.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=85',
    icon: Users,
  },
  {
    number: '03',
    name: 'Cardio Fitness',
    description: 'Improve stamina, heart health and overall fitness.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?auto=format&fit=crop&w=900&q=85',
    icon: HeartPulse,
  },
];

const features = [
  {
    icon: Dumbbell,
    title: 'Modern Equipment',
    text: 'Train with quality fitness equipment.',
  },
  {
    icon: Users,
    title: 'Expert Trainers',
    text: 'Learn from experienced fitness professionals.',
  },
  {
    icon: Activity,
    title: 'Personalized Plans',
    text: 'Follow a routine built around your goals.',
  },
  {
    icon: Zap,
    title: 'Motivating Space',
    text: 'Stay focused in an energetic environment.',
  },
];

export default function Home() {
  return (
    <main>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-image" />

        <div className="hero-content container">
          <div className="hero-copy">
            <p className="section-label">FITZONE FITNESS CLUB</p>

            <h1>
              STRONGER
              <span>EVERYDAY</span>
            </h1>

            <p className="hero-description">
              Build a healthier, stronger and happier you with FITZONE.
            </p>

            <div className="hero-actions">
              <Link to="/membership" className="primary-button">
                Get Started <ArrowRight size={17} />
              </Link>

              <Link to="/gallery" className="outline-button">
                <span className="play-icon">▶</span>
                Explore Gym
              </Link>
            </div>

            <div className="hero-stats">
              {stats.map(({ icon: Icon, value, label }) => (
                <div className="hero-stat" key={label}>
                  <Icon size={23} />
                  <div>
                    <strong>{value}</strong>
                    <small>{label}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-tagline">
            <span>No Limits</span>
            <i />
          </div>

          <div className="hero-scroll">
            <span />
            SCROLL TO EXPLORE
          </div>
        </div>
      </section>

      {/* INTRO SECTION */}
      <section className="home-intro section-padding">
        <div className="container intro-inner">

          <Reveal direction="left">
            <div className="intro-heading">
              <p className="section-label">YOUR FITNESS. YOUR JOURNEY.</p>

              <h2 className="section-title">
                BUILT FOR YOUR <span className="accent-text">NEXT LEVEL.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <p className="intro-description">
              Train with purpose. Get stronger every day. Discover a fitness
              environment designed to help you become your best self.
            </p>
          </Reveal>

        </div>
      </section>

      {/* PROGRAMS SECTION */}
      <section className="program-section section-padding">
        <div className="container">

          <Reveal>
            <div className="program-heading">
              <div>
                <p className="section-label">TRAIN YOUR WAY</p>

                <h2 className="section-title">
                  OUR <span className="accent-text">PROGRAMS.</span>
                </h2>
              </div>

              <Link to="/programs" className="outline-button">
                View All Programs <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>

          <div className="program-grid">
            {programs.map(
              ({ number, name, description, image, icon: Icon }, index) => (
                <Reveal
                  key={number}
                  delay={index * 0.15}
                  duration={0.8}
                >
                  <article className="program-card">
                    <img src={image} alt={name} loading="lazy" />

                    <div className="program-overlay" />

                    <span className="program-number">{number}</span>

                    <div className="program-content">
                      <Icon size={25} />

                      <h3>{name}</h3>

                      <p>{description}</p>

                      <Link to="/programs" aria-label={`Explore ${name}`}>
                        Explore Program <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              )
            )}
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section section-padding">
        <div className="container">

          <Reveal>
            <div className="features-heading">
              <p className="section-label">THE FITZONE DIFFERENCE</p>

              <h2 className="section-title">
                MORE THAN A <span className="accent-text">GYM.</span>
              </h2>

              <p>Everything you need to make every workout count.</p>
            </div>
          </Reveal>

          <div className="features-grid">
            {features.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                key={title}
                delay={index * 0.12}
                duration={0.8}
              >
                <article className="feature-card">
                  <Icon size={30} />

                  <h3>{title}</h3>

                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
