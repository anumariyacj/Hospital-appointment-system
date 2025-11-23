import './service.css';
import Navbar from '../../components/NavBar/navbar';
import axios from '../../utilis/axios';
import { useEffect, useState } from 'react';
import { Facebook } from 'lucide-react';
import { Linkedin } from 'lucide-react';
import { Twitter } from 'lucide-react';
import { Youtube } from 'lucide-react';
import { Instagram } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const service = () => {
  const [Ser, setSer] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredServices, setFilteredServices] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const navigate = useNavigate();

  const getSer = async () => {
    try {
      const response = await axios.get('/service');
      setSer(response.data);
      // setFilteredServices(response.data); // ← show all initially
    } catch (error) {
      console.error('Error fetching service:', error);
    }
  };

  const handleSearch = () => {
    setHasSearched(true);
    const filtered = Ser.filter(service =>
      service.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredServices(filtered);
  };

  const onmore = id => {
    navigate('/service/' + id);
  };

  const onserbook = id => {
    navigate('/service/' + id + '/serappoinment');
  };

  useEffect(() => {
    getSer();
  }, []);
  return (
    <>
      <Navbar />
      <div className="ser-search">
        <input
          type="text"
          placeholder="Search service"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <div className="service-container-1">
        {/* {!hasSearched && filteredServices.length === 0 && (
          <p>Loading services...</p>
        )} */}

        {hasSearched && filteredServices.length === 0 && (
          <p>No services found.</p>
        )}

        {filteredServices.map((item, index) => (
          <div className="service" key={index}>
            <div className="service-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="service-content">
              <p>{item.name}</p>
              <h4>{item.description}</h4>
              <div className="more-ser">
                <h5 className="read" onClick={() => onmore(item._id)}>
                  Read More
                </h5>
                <button onClick={() => onserbook(item._id)}>Book</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card-service">
        <img src="1758262450848.jpg" alt="" />
        <div className="card-item">
          <h1>🕒 Available 24 / 7</h1>
          <p>🚨 Emergency: 9023</p>
          <p>🚑 Ambulance: 1066</p>
          <p>💊 Pharmacy: 9320000010</p>
          <p>📞 Health Helpline: 1800-002-2345</p>
        </div>
        <img src="1758699880340.jpg" alt="" />
      </div>

      <div className="service-container">
        {Ser.map((item, index) => (
          <div className="service" key={index}>
            <div className="service-image">
              <img src={item.image} alt={item.fullname} />
            </div>
            <div className="service-content">
              <p>{item.name}</p>
              <h4>{item.description}</h4>
              <div className="more-ser">
                <h5
                  className="read"
                  onClick={() => {
                    onmore(item._id);
                  }}
                >
                  Read More
                </h5>
                <button
                  onClick={() => {
                    onserbook(item._id);
                  }}
                >
                  Book
                </button>
              </div>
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

export default service;
