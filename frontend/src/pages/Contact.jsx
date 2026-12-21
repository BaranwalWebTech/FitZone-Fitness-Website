
import { useState } from 'react';
import {
  ArrowUpRight,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Membership Enquiry',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Membership Enquiry',
      message: '',
    });
  }

  return (
    <main className="contact-page">

      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="container contact-hero-content">
          <Reveal>
            <p className="section-label">WE'RE HERE TO HELP</p>

            <h1>
              LET'S START
              <span> SOMETHING STRONG.</span>
            </h1>

            <p>
              Have a question or ready to begin your fitness journey?
              We'd love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section section-padding">
        <div className="container">

          <Reveal>
            <div className="contact-heading">
              <p className="section-label">GET IN TOUCH</p>

              <h2 className="section-title">
                MAKE YOUR <span className="accent-text">MOVE.</span>
              </h2>
            </div>
          </Reveal>

          <div className="contact-layout">

            {/* CONTACT DETAILS */}
            <Reveal direction="left">
              <div className="contact-details">

                <p className="contact-intro">
                  Whether you need membership information, training
                  guidance or simply want to know more about FITZONE,
                  our team is ready to help.
                </p>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <MapPin size={21} />
                  </span>
                  <div>
                    <h3>VISIT US</h3>
                    <p>FITZONE Fitness Club</p>
                    <p>Mumbai, Maharashtra, India</p>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Phone size={21} />
                  </span>
                  <div>
                    <h3>CALL US</h3>
                    <p>+91 9321324984</p>
                    <small>Sample contact number for prototype</small>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Mail size={21} />
                  </span>
                  <div>
                    <h3>EMAIL US</h3>
                    <p>hello@fitzone.example</p>
                    <small>Sample email for prototype</small>
                  </div>
                </div>

                <div className="contact-detail-item">
                  <span className="contact-detail-icon">
                    <Clock size={21} />
                  </span>
                  <div>
                    <h3>OPENING HOURS</h3>
                    <p>Monday – Saturday</p>
                    <p>6:00 AM – 10:00 PM</p>
                    <p>Sunday: 7:00 AM – 2:00 PM</p>
                  </div>
                </div>

              </div>
            </Reveal>

            {/* CONTACT FORM */}
            <Reveal direction="right" delay={0.15}>
              <div className="contact-form-wrapper">
                <p className="section-label">SEND AN ENQUIRY</p>
                <h3>LET'S TALK.</h3>

                {submitted ? (
                  <div className="contact-success">
                    <CheckCircle2 size={42} />

                    <h4>THANK YOU!</h4>

                    <p>
                      Your demo enquiry has been submitted successfully.
                      This prototype does not send data to a server.
                    </p>

                    <button
                      className="outline-button"
                      onClick={() => setSubmitted(false)}
                    >
                      Send Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">YOUR NAME</label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          placeholder="Enter your name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="email">EMAIL ADDRESS</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="phone">PHONE NUMBER</label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          placeholder="Enter phone number"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="subject">SUBJECT</label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                        >
                          <option>Membership Enquiry</option>
                          <option>Personal Training</option>
                          <option>Group Classes</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">YOUR MESSAGE</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button type="submit" className="primary-button">
                      Send Message <ArrowUpRight size={17} />
                    </button>

                  </form>
                )}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="contact-location">
        <div className="container contact-location-inner">

          <Reveal direction="left">
            <div>
              <p className="section-label">FIND YOUR WAY HERE</p>

              <h2 className="section-title">
                YOUR NEXT <span className="accent-text">WORKOUT AWAITS.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal direction="right" delay={0.15}>
            <div className="location-placeholder">
              <MapPin size={35} />

              <h3>FITZONE FITNESS CLUB</h3>

              <p>Mumbai, Maharashtra, India</p>

              <small>Sample location for website prototype</small>
            </div>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
