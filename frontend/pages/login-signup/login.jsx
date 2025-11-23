import { useState } from 'react';
import './login.css';
import Navbar from '../../components/NavBar/navbar';
import { useNavigate } from 'react-router-dom';
import axios from '../../utilis/axios';

const API_URLS = {
  Admin: 'http://localhost:8000/admin/login',
  Doctor: 'http://localhost:8000/doctor/login',
  Patient: 'http://localhost:8000/user/login',
};

const FORGOT_URLS = {
  Admin: 'http://localhost:8000/admin/forgot-password',
  Doctor: 'http://localhost:8000/doctor/forgot-password',
  Patient: 'http://localhost:8000/user/forgot-password',
};

const Login = () => {
  const [isLoginView, setIsLoginView] = useState(true);
  const [isForgotPasswordView, setIsForgotPasswordView] = useState(false);
  const [role, setRole] = useState('Patient');
  const navigate = useNavigate();

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [registerForm, setRegisterForm] = useState({
    fullname: '',
    email: '',
    password: '',
    confirmpassword: '',
    phonenumber: '',
    dateofbirth: '',
    gender: '',
    address: {
      housename: '',
      street: '',
      city: '',
      state: '',
      pincode: '',
    },
  });

  const [forgotForm, setForgotForm] = useState({
    email: '',
    newPassword: '',
    confirmNewPassword: '',
  });

  // Handle login form changes
  const handleLoginChange = e => {
    const { name, value } = e.target;
    setLoginForm(prev => ({ ...prev, [name]: value }));
  };

  // Handle register form changes
  const handleRegisterChange = e => {
    const { name, value } = e.target;

    if (['housename', 'street', 'city', 'state', 'pincode'].includes(name)) {
      setRegisterForm(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setRegisterForm(prev => ({ ...prev, [name]: value }));
    }
  };

  // Handle login submit
  const handleLoginSubmit = async e => {
    e.preventDefault();

    const loginUrl = API_URLS[role];

    try {
      const response = await fetch(loginUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(loginForm),
      });

      const data = await response.json();
      console.log(data);

      if (!response.ok) {
        alert(data.message || 'Login failed');
        return;
      }

      alert(data.message || 'Login successful');

      localStorage.setItem('token', data.token);
      localStorage.setItem('role', role);
      localStorage.setItem('user', JSON.stringify(data.user));

      if (role === 'Admin') navigate('/admin-dashboard');
      else if (role === 'Doctor') navigate('/doctor-dashboard');
      else navigate('/patient-dashboard');
    } catch (error) {
      console.error('Login error:', error);
      alert('Something went wrong. Please try again later.');
    }
  };

  // Handle register submit
  const handleRegisterSubmit = async e => {
    e.preventDefault();

    if (registerForm.password !== registerForm.confirmpassword) {
      alert('Passwords do not match');
      return;
    }

    try {
      const response = await axios.post('/user/register', registerForm);
      console.log(response.data);
      alert('Registration successful!');
      setIsLoginView(true);
    } catch (error) {
      console.error('Registration error:', error);
      alert('Registration failed. Please try again.');
    }
  };

  // ✅ Handle forgot password submit (fixed URLs)
  const handleForgotPasswordSubmit = async e => {
    e.preventDefault();

    const forgotUrl = FORGOT_URLS[role];

    try {
      const response = await fetch(forgotUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(forgotForm),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || 'Failed to reset password');
        return;
      }

      alert(data.message || 'Password changed successfully');
      setIsForgotPasswordView(false);
      setForgotForm({ email: '', newPassword: '' });
    } catch (err) {
      console.error('Forgot password error:', err);
      alert('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="auth-page-container">
      <Navbar />
      <div className="auth-card-wrapper">
        <div className="auth-card">
          <div className="tabs">
            {!isForgotPasswordView && (
              <>
                <button
                  className={`tab-btn ${isLoginView ? 'active' : ''}`}
                  onClick={() => setIsLoginView(true)}
                >
                  Login
                </button>
                <button
                  className={`tab-btn ${!isLoginView ? 'active' : ''}`}
                  onClick={() => setIsLoginView(false)}
                >
                  Register
                </button>
              </>
            )}
          </div>

          {isForgotPasswordView ? (
            // 🔹 Forgot Password Form
            <form onSubmit={handleForgotPasswordSubmit} className="auth-form">
              <h3>Forgot Password</h3>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={forgotForm.email}
                onChange={e =>
                  setForgotForm({ ...forgotForm, email: e.target.value })
                }
                required
              />
              <input
                type="password"
                name="newPassword"
                placeholder="Enter new password"
                value={forgotForm.newPassword}
                onChange={e =>
                  setForgotForm({ ...forgotForm, newPassword: e.target.value })
                }
                required
              />
              <input
                type="password"
                name="confirmNewPassword"
                placeholder="Confirm new password"
                value={forgotForm.confirmNewPassword}
                onChange={e =>
                  setForgotForm({
                    ...forgotForm,
                    confirmNewPassword: e.target.value,
                  })
                }
                required
              />

              <div className="role-selection">
                <label className="role-label">Role selection</label>
                <div className="radio-group">
                  <input
                    type="radio"
                    id="forgot-patient"
                    name="role"
                    value="Patient"
                    checked={role === 'Patient'}
                    onChange={() => setRole('Patient')}
                  />
                  <label htmlFor="forgot-patient">Patient</label>

                  <input
                    type="radio"
                    id="forgot-doctor"
                    name="role"
                    value="Doctor"
                    checked={role === 'Doctor'}
                    onChange={() => setRole('Doctor')}
                  />
                  <label htmlFor="forgot-doctor">Doctor</label>

                  <input
                    type="radio"
                    id="forgot-admin"
                    name="role"
                    value="Admin"
                    checked={role === 'Admin'}
                    onChange={() => setRole('Admin')}
                  />
                  <label htmlFor="forgot-admin">Admin</label>
                </div>
              </div>

              <button type="submit" className="auth-button">
                Change Password
              </button>

              <p
                onClick={() => setIsForgotPasswordView(false)}
                style={{
                  color: '#007bff',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                ← Back to Login
              </p>
            </form>
          ) : isLoginView ? (
            // 🔹 Login Form
            <form onSubmit={handleLoginSubmit} className="auth-form">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={loginForm.email}
                onChange={handleLoginChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={handleLoginChange}
                required
              />

              <div className="role-selection">
                <label className="role-label">Role selection</label>
                <div className="radio-group">
                  <input
                    type="radio"
                    id="login-patient"
                    name="role"
                    value="Patient"
                    checked={role === 'Patient'}
                    onChange={() => setRole('Patient')}
                  />
                  <label htmlFor="login-patient">Patient</label>

                  <input
                    type="radio"
                    id="login-doctor"
                    name="role"
                    value="Doctor"
                    checked={role === 'Doctor'}
                    onChange={() => setRole('Doctor')}
                  />
                  <label htmlFor="login-doctor">Doctor</label>

                  <input
                    type="radio"
                    id="login-admin"
                    name="role"
                    value="Admin"
                    checked={role === 'Admin'}
                    onChange={() => setRole('Admin')}
                  />
                  <label htmlFor="login-admin">Admin</label>
                </div>
              </div>

              <p
                style={{
                  color: '#007bff',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
                onClick={() => setIsForgotPasswordView(true)}
              >
                Forgot Password?
              </p>

              <button type="submit" className="auth-button">
                Login
              </button>
            </form>
          ) : (
            // 🔹 Register Form
            <form onSubmit={handleRegisterSubmit} className="auth-form">
              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                value={registerForm.fullname}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={registerForm.email}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={registerForm.password}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="password"
                name="confirmpassword"
                placeholder="Confirm Password"
                value={registerForm.confirmpassword}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="tel"
                name="phonenumber"
                placeholder="Phone Number"
                value={registerForm.phonenumber}
                onChange={handleRegisterChange}
                required
              />
              <div className="birth">
                <p>Date of birth:</p>
                <input
                  type="date"
                  name="dateofbirth"
                  value={registerForm.dateofbirth}
                  onChange={handleRegisterChange}
                  required
                />
              </div>

              <div className="gender-selection">
                <label>Gender:</label>
                <div className="radio-group">
                  <input
                    type="radio"
                    id="gender-male"
                    name="gender"
                    value="Male"
                    checked={registerForm.gender === 'Male'}
                    onChange={handleRegisterChange}
                  />
                  <label htmlFor="gender-male">Male</label>

                  <input
                    type="radio"
                    id="gender-female"
                    name="gender"
                    value="Female"
                    checked={registerForm.gender === 'Female'}
                    onChange={handleRegisterChange}
                  />
                  <label htmlFor="gender-female">Female</label>

                  <input
                    type="radio"
                    id="gender-other"
                    name="gender"
                    value="Other"
                    checked={registerForm.gender === 'Other'}
                    onChange={handleRegisterChange}
                  />
                  <label htmlFor="gender-other">Other</label>
                </div>
              </div>

              <h4>Address</h4>
              <input
                type="text"
                name="housename"
                placeholder="House Name"
                value={registerForm.address.housename}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="text"
                name="street"
                placeholder="Street"
                value={registerForm.address.street}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="text"
                name="city"
                placeholder="City"
                value={registerForm.address.city}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={registerForm.address.state}
                onChange={handleRegisterChange}
                required
              />
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={registerForm.address.pincode}
                onChange={handleRegisterChange}
                required
              />

              <button type="submit" className="auth-button">
                Register
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
