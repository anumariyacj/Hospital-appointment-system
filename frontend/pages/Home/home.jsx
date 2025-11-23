import Navbar from '../../components/NavBar/navbar';
import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Youtube } from 'lucide-react';
import { Instagram } from 'lucide-react';
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './home.css';
import { useEffect, useState } from 'react';

const Home = () => {
  const [searchName, setSearchName] = useState('');
  const [searchDepartment, setSearchDepartment] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    setLoading(true);
    setHasSearched(true);
    try {
      let query = '?';
      if (searchName) query += `name=${encodeURIComponent(searchName)}&`;
      if (searchDepartment)
        query += `department=${encodeURIComponent(searchDepartment)}&`;

      query = query.slice(0, -1);

      const res = await fetch(`http://localhost:8000/doctor${query}`);
      if (!res.ok) throw new Error('Failed to fetch doctors');
      const data = await res.json();
      console.log('Search results:', data);
      setResults(data);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    }
    setLoading(false);
  };

  const images = [
    '1758208953378.jpg',
    '1758208953348.jpg',
    '1758092336478.jpg',
    '1758092336647.jpg',
    '1758092336517.jpg',
    '1758092336562.jpg',
    '1758092336615.jpg',
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <>
      <Navbar />
      <div className="emergency">
        <div className="scrolling-text">
          <span>📞 Call: +91-123456789</span>
          <span className="separator">|</span>
          <span>🚨 Emergency: 9023</span>
          <span className="separator">|</span>
          <span>📞 Health Helpline: 1800-002-2345</span>
          <span className="separator">|</span>
          <span>🚑 Ambulance: 1066</span>
        </div>
      </div>
      <div className="banner-slider">
        <Slider {...settings}>
          {images.map((src, index) => (
            <div key={index} className="slide">
              <img src={src} alt={`banner-${index}`} />
            </div>
          ))}
        </Slider>
      </div>

      <div className="search-container">
        <h1>Quick Search</h1>
        <div className="search">
          <input
            className="name-search"
            type="text"
            placeholder="Search by Doctor name"
            value={searchName}
            onChange={e => setSearchName(e.target.value)}
          />
          <h1>OR</h1>
          <select
            className="dep-search"
            value={searchDepartment}
            onChange={e => setSearchDepartment(e.target.value)}
          >
            <option value="">Select Department</option>
            <option value="cardiology">Cardiology</option>
            <option value="neurology">Neurology</option>
            <option value="orthopedics">Orthopedics</option>
            <option value="Psychiatry">Psychiatry</option>
            <option value="dermatology">Dermatology</option>
            <option value="Obstetrics & Gynecology">
              Obstetrics & Gynecology
            </option>
            <option value="Pediatrics">Pediatrics</option>
            <option value="ENT">ENT</option>
            <option value="Urology">Urology</option>
            <option value="Anesthesiology">Anesthesiology</option>
            <option value="Nephrology">Nephrology</option>
            <option value="Pulmonology">Pulmonology</option>
            <option value="Radiology">Radiology</option>
          </select>
          <button onClick={handleSearch}>Search</button>
        </div>
        <div className="search-results">
          {loading && <p>Loading...</p>}

          {!loading && hasSearched && results.length === 0 && (
            <p>No doctors found.</p>
          )}

          {!loading && results.length > 0 && (
            <ul>
              {results.map(doc => (
                <li key={doc._id}>
                  <h3>{doc.fullname || 'Unnamed Doctor'}</h3>
                  <p>{doc.job || 'No job specified'}</p>
                  <p>Department: {doc.area || 'Unknown'}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="oasis-container">
        <h3>Why OASIS Hospital ?</h3>
        <h2>
          Our team of experts provides top-notch medical treatment with empathy
          using the most advanced technology.
        </h2>
        <p>
          Your health is our priority.Oasis Hospital ensures you and your family
          receive the best possible medical care and assistance.We strive to
          create a warm and safe healing environment for you and your
          family.Over the past decade,Oasis has been unflinchingly devoted to
          improving healthcare and treatment.Medical specialists have been
          working diligently to conduct research and educate future generations
          of doctors and healthcare workers.
        </p>
        <div className="facility">
          <div className="facility-item">
            <h1>1200+</h1>
            <p>Bed Capacity</p>
          </div>
          <div className="divider">|</div>
          <div className="facility-item">
            <h1>5M+</h1>
            <p>Cured Patients</p>
          </div>
          <div className="divider">|</div>
          <div className="facility-item">
            <h1>100+</h1>
            <p>Medical Apparatus</p>
          </div>
        </div>
      </div>
      <div className="specialities">
        <h1>Our Departments</h1>
        <div className="card-grid">
          <div className="card">
            <h3>Cardiology</h3>
            <h5>Complete heart health from check ups to advanced surgery.</h5>
          </div>
          <div className="card">
            <h3>Neurology</h3>
            <h5>Expert care for brain and spine.</h5>
          </div>
          <div className="card">
            <h3>Orthopaedics</h3>
            <h5>Restoring your movement,one step at a time.</h5>
          </div>
          <div className="card">
            <h3>Pediatrics</h3>
            <h5>Compassionate health for your child's health.</h5>
          </div>
          <div className="card">
            <h3>Dermatology</h3>
            <h5>Radiant,healthy skin starts here.</h5>
          </div>
          <div className="card">
            <h3>Emergency & Tramer care</h3>
          </div>
          <div className="card">
            <h3>Surgery</h3>
            <h5>Skillful hands,exceptional surgical outcomes.</h5>
          </div>
          <div className="card">
            <h3>Dental</h3>
            <h5>Healthy smiles for a lifetime of confidence.</h5>
          </div>
          <div className="card">
            <h3>ENT</h3>
            <h5>Healthy teeth,beautiful smile,lifetime confidence.</h5>
          </div>
          <div className="card">
            <h3>General Medicine</h3>
            <h5>Comprehensive care for your overall health.</h5>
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

export default Home;
