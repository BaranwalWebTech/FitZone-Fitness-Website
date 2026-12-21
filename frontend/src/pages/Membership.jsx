
import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';
import './Membership.css';

const plans = [
  {
    name: 'BASIC',
    description: 'Everything you need to get started.',
    monthly: 999,
    yearly: 9990,
    features: [
      'Access to gym floor',
      'Basic workout equipment',
      'Locker facility',
      'General fitness guidance',
    ],
    featured: false,
  },
  {
    name: 'PRO',
    description: 'More support for better results.',
    monthly: 1799,
    yearly: 17990,
    features: [
      'Everything in Basic',
      'Group fitness classes',
      'Personal workout plan',
      'Nutrition guidance',
      'Priority equipment access',
    ],
    featured: true,
  },
  {
    name: 'ELITE',
    description: 'The complete fitness experience.',
    monthly: 2999,
    yearly: 29990,
    features: [
      'Everything in Pro',
      'Personal training sessions',
      'Advanced fitness assessment',
      'Dedicated trainer support',
      'Premium locker access',
    ],
    featured: false,
  },
];

export default function Membership() {
  const [yearly, setYearly] = useState(false);

  return (
    <main className="membership-page">

      {/* HERO SECTION */}
      <section className="membership-hero">
        <div className="container membership-hero-content">
          <Reveal>
            <p className="section-label">INVEST IN YOURSELF</p>

            <h1>
              MEMBERSHIP THAT
              <span> MOVES YOU.</span>
            </h1>

            <p>
              Choose your plan. Commit to your goals.
              Build a stronger version of yourself.
            </p>
          </Reveal>
        </div>
      </section>

      {/* MEMBERSHIP PLANS */}
      <section className="membership-plans section-padding">
        <div className="container">

          <Reveal>
            <div className="membership-heading">
              <p className="section-label">FIND YOUR FIT</p>

              <h2 className="section-title">
                CHOOSE YOUR <span className="accent-text">PLAN.</span>
              </h2>

              <p>
                Flexible membership options designed
                around your fitness journey.
              </p>
            </div>
          </Reveal>

          {/* BILLING TOGGLE */}
          <Reveal delay={0.1}>
            <div className="billing-toggle">
              <button
                className={!yearly ? 'billing-active' : ''}
                onClick={() => setYearly(false)}
              >
                Monthly
              </button>

              <button
                className={yearly ? 'billing-active' : ''}
                onClick={() => setYearly(true)}
              >
                Yearly <span>SAVE UP TO 17%</span>
              </button>
            </div>
          </Reveal>

          {/* PRICING CARDS */}
          <div className="membership-grid">
            {plans.map((plan, index) => (
              <Reveal
                key={plan.name}
                delay={index * 0.15}
                duration={0.8}
              >
                <article
                  className={`membership-card ${
                    plan.featured ? 'featured-plan' : ''
                  }`}
                >
                  {plan.featured && (
                    <span className="popular-label">
                      MOST POPULAR
                    </span>
                  )}

                  <p className="plan-name">{plan.name}</p>

                  <p className="plan-description">
                    {plan.description}
                  </p>

                  <div className="plan-price">
                    <span className="currency">₹</span>

                    <strong>
                      {(yearly ? plan.yearly : plan.monthly).toLocaleString('en-IN')}
                    </strong>

                    <span className="price-period">
                      / {yearly ? 'year' : 'month'}
                    </span>
                  </div>

                  <div className="plan-divider"></div>

                  <p className="features-heading">
                    WHAT'S INCLUDED
                  </p>

                  <ul className="plan-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>
                        <Check size={17} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={
                      plan.featured
                        ? 'primary-button plan-button'
                        : 'outline-button plan-button'
                    }
                  >
                    Choose {plan.name} <ArrowUpRight size={17} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="membership-note">
              * These are sample prices for the FITZONE website prototype.
              Actual membership prices and availability would need confirmation.
            </p>
          </Reveal>

        </div>
      </section>

      {/* CTA SECTION */}
      <section className="membership-cta section-padding">
        <div className="container membership-cta-inner">
          <Reveal>
            <p className="section-label">
              YOUR NEXT CHAPTER STARTS HERE
            </p>

            <h2>
              STOP WAITING.
              <span> START TRAINING.</span>
            </h2>

            <p>
              Your goals deserve a plan. Take the first step
              towards a stronger you.
            </p>

            <Link to="/contact" className="primary-button">
              Get Started <ArrowUpRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
