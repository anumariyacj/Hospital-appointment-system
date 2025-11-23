import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import axios from '../../utilis/axios';
import './navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const [gender, setGender] = useState(null);

  useEffect(() => {
    const fetchPatientGender = async () => {
      if (role === 'Patient' && token) {
        try {
          const decoded = JSON.parse(atob(token.split('.')[1]));
          const response = await axios.get(`/user/${decoded.id}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          setGender(response.data.gender);
        } catch (err) {
          console.error('Failed to fetch patient gender:', err);
        }
      }
    };

    fetchPatientGender();
  }, [role, token]);

  const click = path => {
    if (location.pathname !== path) {
      navigate(path);
    }
  };

  const getClass = path =>
    location.pathname === path ? 'nav-item active' : 'nav-item';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    navigate('/login');
  };

  const patientImages = {
    Male: '1760335596588.jpg',
    Female: '1760335596610.jpg',
    Other: 'R.png',
  };

  const getPatientImage = gender =>
    patientImages[gender] || patientImages['Other'];

  return (
    <nav>
      <div className="left">
        <img src="1758092870119.png" alt="icon" />
        <h1 className="oasis">OASIS</h1>
        <h1 className="hospital-oasis">HOSPITAL</h1>
      </div>

      <div className="right">
        <p>🚨 9023</p>
        <p onClick={() => click('/')} className={getClass('/')}>
          Home
        </p>
        <p onClick={() => click('/doctors')} className={getClass('/doctors')}>
          Doctors
        </p>
        <p onClick={() => click('/services')} className={getClass('/services')}>
          Services
        </p>
        <p onClick={() => click('/about')} className={getClass('/about')}>
          About us
        </p>

        {token ? (
          <div
            className="user-menu"
            style={{ display: 'flex', alignItems: 'center' }}
          >
            {role === 'Admin' ? (
              <img
                src="1760335596638.jpg"
                alt="Admin"
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  cursor: 'pointer',
                }}
                onClick={() => click('/admin-dashboard')}
              />
            ) : role === 'Doctor' ? (
              <img
                src="doctor-icon-flat-vector.jpg"
                alt="Doctor"
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  cursor: 'pointer',
                }}
                onClick={() => click('/doctor-dashboard')}
              />
            ) : // Patient role with gender-based image
            gender ? (
              <img
                src={getPatientImage(gender)}
                alt="Patient"
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  cursor: 'pointer',
                }}
                onClick={() => click('/patient-dashboard')}
              />
            ) : (
              <FaUserCircle
                size={28}
                style={{ cursor: 'pointer' }}
                onClick={() => click('/patient-dashboard')}
              />
            )}

            <button
              onClick={handleLogout}
              style={{
                marginLeft: 10,
                padding: '5px 10px',
                cursor: 'pointer',
                borderRadius: 4,
                border: 'none',
                backgroundColor: '#007bff',
                color: 'white',
              }}
            >
              Logout
            </button>
          </div>
        ) : (
          <h3
            onClick={() => click('/login')}
            className={getClass('/login') + ' login'}
          >
            Login / signup
          </h3>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
