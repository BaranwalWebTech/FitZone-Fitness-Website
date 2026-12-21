
import { ArrowUpRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Trainers.css';

const trainers = [
  {
    name: 'Alex Morgan',
    role: 'Head Strength Coach',
    experience: '8 YEARS EXPERIENCE',
    specialty: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=85',
    number: '01',
  },
  {
    name: 'Sarah Williams',
    role: 'Personal Fitness Trainer',
    experience: '6 YEARS EXPERIENCE',
    specialty: 'Personal Training',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=85',
    number: '02',
  },
  {
    name: 'Daniel Carter',
    role: 'Performance Coach',
    experience: '7 YEARS EXPERIENCE',
    specialty: 'Functional Fitness',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=85',
    number: '03',
  },
  {
    name: 'Emily Parker',
    role: 'Cardio & Fitness Coach',
    experience: '5 YEARS EXPERIENCE',
    specialty: 'Cardio & Endurance',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=85',
    number: '04',
  },
];

export default function Trainers() {
  return (
    <main className="trainers-page">

      {/* HERO SECTION */}
      <section className="trainers-hero">
        <div className="container trainers-hero-content">
          <Reveal>
            <p className="section-label">MEET THE TEAM</p>

            <h1>
              TRAIN WITH <span>THE BEST.</span>
            </h1>

            <p>
              Meet the people who bring knowledge, energy and
              motivation to every training session.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TRAINERS SECTION */}
      <section className="trainers-section section-padding">
        <div className="container">

          <Reveal>
            <div className="trainers-heading">
              <div>
                <p className="section-label">YOUR FITNESS PARTNERS</p>

                <h2 className="section-title">
                  MEET OUR <span className="accent-text">TRAINERS.</span>
                </h2>
              </div>

              <p>
                Expert guidance. Personal attention.
                A team committed to helping you progress.
              </p>
            </div>
          </Reveal>

          <div className="trainers-grid">
            {trainers.map((trainer, index) => (
              <Reveal
                key={trainer.number}
                delay={index * 0.12}
                duration={0.8}
              >
                <article className="trainer-card">

                  <div className="trainer-image">
                    <img
                      src={trainer.image}
                      alt={trainer.name}
                      loading="lazy"
                    />

                    <span className="trainer-number">
                      {trainer.number}
                    </span>

                    <span className="trainer-experience">
                      {trainer.experience}
                    </span>
                  </div>

                  <div className="trainer-info">
                    <div>
                      <p className="trainer-specialty">
                        {trainer.specialty}
                      </p>

                      <h3>{trainer.name}</h3>

                      <p className="trainer-role">
                        {trainer.role}
                      </p>
                    </div>

                    <div className="trainer-arrow">
                      <ArrowUpRight size={21} />
                    </div>
                  </div>

                </article>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* TRAINING PHILOSOPHY */}
      <section className="trainer-quote section-padding">
        <div className="container trainer-quote-inner">
          <Reveal>
            <Award size={38} />

            <p className="section-label">
              OUR TRAINING PHILOSOPHY
            </p>

            <h2>
              GREAT RESULTS START WITH
              <span> GREAT GUIDANCE.</span>
            </h2>

            <p>
              The right support can make every step of your fitness
              journey more focused, consistent and rewarding.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="trainers-cta section-padding">
        <div className="container trainers-cta-inner">

          <Reveal direction="left">
            <div>
              <p className="section-label">LET'S GET STARTED</p>

              <h2 className="section-title">
                YOUR GOALS. <span className="accent-text">OUR SUPPORT.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <Link to="/membership" className="primary-button">
              Join FITZONE <ArrowUpRight size={17} />
            </Link>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
