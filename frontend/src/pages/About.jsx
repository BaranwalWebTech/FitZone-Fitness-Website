
import { ArrowRight, Award, Dumbbell, Target, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './About.css';

const values = [
  {
    icon: Target,
    title: 'Goal Focused',
    text: 'Every workout has a purpose. Every effort takes you closer to your goals.',
  },
  {
    icon: Users,
    title: 'Strong Community',
    text: 'Train alongside people who motivate you to keep moving forward.',
  },
  {
    icon: Award,
    title: 'Quality Training',
    text: 'A supportive environment with expert guidance and modern equipment.',
  },
];

export default function About() {
  return (
    <main className="about-page">

      {/* HERO SECTION */}
      <section className="about-hero">
        <div className="container about-hero-content">
          <Reveal>
            <p className="section-label">GET TO KNOW US</p>

            <h1>
              WE ARE <span>FITZONE.</span>
            </h1>

            <p>
              More than a gym. A place to challenge yourself,
              build confidence and become stronger every day.
            </p>
          </Reveal>
        </div>
      </section>

      {/* STORY SECTION */}
      <section className="about-story section-padding">
        <div className="container about-story-grid">

          <Reveal direction="left">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1100&q=85"
                alt="Modern fitness gym"
              />

              <div className="about-image-label">
                <Dumbbell size={20} />
                <span>BUILT FOR PROGRESS</span>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="about-story-content">
              <p className="section-label">OUR STORY</p>

              <h2 className="section-title">
                YOUR JOURNEY.
                <span className="accent-text"> OUR PASSION.</span>
              </h2>

              <p>
                FITZONE is built around one simple belief:
                becoming stronger starts with showing up.
              </p>

              <p>
                Whether you're beginning your fitness journey
                or pushing towards a new personal best, our goal
                is to create an environment where you can train,
                improve and stay motivated.
              </p>

              <Link to="/programs" className="primary-button">
                Explore Programs <ArrowRight size={17} />
              </Link>
            </div>
          </Reveal>

        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="about-values section-padding">
        <div className="container">

          <Reveal>
            <div className="about-section-heading">
              <p className="section-label">WHAT DRIVES US</p>

              <h2 className="section-title">
                THE FITZONE <span className="accent-text">MINDSET.</span>
              </h2>
            </div>
          </Reveal>

          <div className="about-values-grid">
            {values.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                key={title}
                delay={index * 0.15}
                duration={0.8}
              >
                <article className="about-value-card">
                  <Icon size={32} />

                  <h3>{title}</h3>

                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="about-cta section-padding">
        <div className="container about-cta-inner">

          <Reveal direction="left">
            <div>
              <p className="section-label">
                YOUR NEXT CHAPTER STARTS HERE
              </p>

              <h2 className="section-title">
                READY TO GET <span className="accent-text">STRONGER?</span>
              </h2>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <Link to="/membership" className="primary-button">
              Join FITZONE <ArrowRight size={17} />
            </Link>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
