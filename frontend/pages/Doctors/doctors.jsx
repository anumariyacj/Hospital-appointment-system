import './doctors.css';
import Navbar from '../../components/NavBar/navbar';
import axios from '../../utilis/axios';
import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Youtube } from 'lucide-react';
import { Instagram } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Doctors = () => {
  const [doc, setDoc] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [searchDepartment, setSearchDepartment] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const navigate = useNavigate();

  const getDoc = async () => {
    try {
      const response = await axios.get('/doctor');
      setDoc(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const onread = id => {
    navigate('/doctor/' + id);
  };

  const onbook = id => {
    navigate('/doctor/' + id + '/docappoinment');
  };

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

  useEffect(() => {
    getDoc();
  }, []);

  return (
    <>
      <Navbar />
      <div className="banner">
        <img src="1758262450590.jpg" alt="banner-1" />
        <img src="1758262450811.jpg" alt="banner-2" />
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
            <option value="pediatrics">Pediatrics</option>
            <option value="dermatology">Dermatology</option>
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
                <div className="card-doctor" key={doc._id}>
                  <img src={doc.image} alt={doc.fullname} />
                  <p>{doc.fullname}</p>
                  <h4>{doc.job}</h4>
                  <div className="more">
                    <h5 className="read" onClick={() => onread(doc._id)}>
                      Read More
                    </h5>
                    <button onClick={() => onbook(doc._id)}>Book</button>
                  </div>
                </div>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="doctor-container">
        {doc.slice(0, 5).map((item, index) => (
          <div className="card-doctor">
            <img src={item.image} alt={item.fullname} />
            <p>{item.fullname}</p>
            <h4>{item.job}</h4>
            <div className="more">
              <h5
                className="read"
                onClick={() => {
                  onread(item._id);
                }}
              >
                Read More
              </h5>

              <button
                onClick={() => {
                  onbook(item._id);
                }}
              >
                Book
              </button>
            </div>
          </div>
        ))}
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

export default Doctors;
