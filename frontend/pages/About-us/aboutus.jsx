import './aboutus.css';
import Navbar from '../../components/NavBar/navbar';
import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Youtube } from 'lucide-react';
import { Instagram } from 'lucide-react';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="about-us">
        <h1>About Us</h1>
      </div>
      <div className="about">
        <img src="1758208953378.jpg" alt="" />
        <h1>Our Story</h1>
        <h3>
          Founded in 2005 by a team of dedicated medical professionals, OASIS
          HOSPITAL was born from a simple yet powerful vision: to build a
          healthcare institution that prioritizes the patient above all else.
          Recognizing a need for a modern, community-focused hospital in the
          region, our founders came together with a shared commitment to
          excellence and compassionate care. What began as a small outpatient
          clinic with a handful of specialties has since grown into a leading
          medical center, renowned for its state-of-the-art facilities and a
          comprehensive range of services. Over the years, we have continually
          invested in cutting-edge technology and expanded our team to include
          some of the most respected experts in the medical field. Our journey
          has been marked by significant milestones, including the opening of
          our advanced surgical wing in 2010 and the launch of our specialized
          children’s health center in 2018. Each step has been guided by our
          unwavering mission to serve the health needs of our community, one
          patient at a time. Today, OASIS HOSPITAL stands as a pillar of
          wellness and a symbol of trust. We are proud of our history and remain
          committed to being your partner in health for generations to come.
        </h3>
      </div>
      <div className="mission">
        <h1>Our Mission</h1>
        <h3>
          Our mission at OASIS HOSPITAL is to provide compassionate,
          high-quality, and accessible healthcare to every member of our
          community. We are dedicated to creating a patient-centered environment
          where cutting-edge medical technology, expert medical professionals,
          and a commitment to individual well-being converge to foster healing
          and promote a healthier life for all.
        </h3>
      </div>
      <div className="values">
        <h1>Our Values</h1>
        <div className="cards-grid">
          <div className="cards">
            <h3>Compassion</h3>
            <h5>
              We treat every patient with empathy, respect, and dignity,
              understanding their unique needs and concerns.
            </h5>
          </div>
          <div className="cards">
            <h3>Excellence</h3>
            <h5>
              We are committed to maintaining the highest standards in medical
              care, from our state-of-the-art facilities to our continuous
              pursuit of professional development.
            </h5>
          </div>
          <div className="cards">
            <h3> Integrity</h3>
            <h5>
              We uphold the principles of honesty, transparency, and ethical
              conduct in all our interactions.
            </h5>
          </div>
          <div className="cards">
            <h3> Innovation</h3>
            <h5>
              We embrace modern technology and innovative practices to ensure
              our patients receive the most effective and advanced treatments
              available.
            </h5>
          </div>
        </div>
      </div>
      <div className="hospital">
        <h1>Why Choose Oasis Hospital ?</h1>
        <p>
          Choosing a hospital is a deeply personal decision. Here's why so many
          people trust their health to Oasis Hospital:
        </p>
        <p>
          * Expert Medical Team: Our hospital is home to a diverse team of
          board-certified doctors, surgeons, nurses, and specialists who are
          leaders in their respective fields.
        </p>
        <p>
          * Advanced Technology: We are equipped with state-of-the-art
          diagnostic and treatment technology, including [mention specific
          technologies if applicable, e.g., MRI machines, advanced surgical
          suites, digital imaging].
        </p>
        <p>
          * Comfort and Convenience: Our modern facilities are designed for your
          comfort. With our new online appointment booking system, we make
          accessing care easier than ever before. You can schedule your visit
          from anywhere, at any time, reducing wait times and streamlining your
          experience.
        </p>
      </div>
      <div className="services">
        <h1>Our Services</h1>
        <div className="grid-cards">
          <div className="cards">
            <img src="1758212840016.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840032.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840049.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840071.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840091.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840112.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840131.jpg" alt="" />
          </div>
          <div className="cards">
            <img src="1758212840152.jpg" alt="" />
          </div>
          <button>
            <h3>LOAD MORE</h3>
          </button>
        </div>
      </div>
      <div className="footer">
        <img src="1758092870119.png" alt="icon" />
        <h1 className="oasis">OASIS</h1>
        <h1 className="hospital-oasis">HOSPITAL</h1>
      </div>
      <div className="locate">
        <h2>Locate Us:</h2>
        <div className="icon">
          <p>
            <Facebook />
          </p>
          <p>
            <Linkedin />
          </p>
          <p>
            {' '}
            <Twitter />
          </p>
          <p>
            <Youtube />
          </p>
          <p>
            <Instagram />
          </p>
        </div>
        <hr />
        <div className="info">
          <div className="info-item">
            <h3>Give us a Call</h3>
            <h5>+91-123456789</h5>
          </div>
          <div className="info-item">
            <h3>Email Us</h3>
            <h5>info@oasishospital.org</h5>
          </div>
          <div className="info-item">
            <h3>For Emergency</h3>
            <h5>+91-5643289023</h5>
          </div>
        </div>
        <hr />
        <div className="last">
          <h3>2025 OASIS Hospital.All rights reserved.</h3>
          <h3>Privacy policy</h3>
        </div>
      </div>
    </>
  );
};
export default About;
