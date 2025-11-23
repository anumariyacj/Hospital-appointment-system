import { useEffect, useState } from 'react';
import axios from '../../utilis/axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/NavBar/navbar';
import './doctor-dashboard.css';

const DoctorDashboard = () => {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        if (!token) {
          alert('Token missing. Please login.');
          navigate('/');
          return;
        }

        const decoded = JSON.parse(atob(token.split('.')[1]));
        const res = await axios.get('/doctor', {
          headers: { Authorization: `Bearer ${token}` },
        });

        const foundDoctor = res.data.find(d => d.email === decoded.email);
        if (!foundDoctor) throw new Error('Doctor not found');
        setDoctor(foundDoctor);
      } catch (err) {
        console.error(err);
        alert('Failed to load dashboard.');
        navigate('/');
      }
    };

    fetchDoctor();
  }, [token, navigate]);

  useEffect(() => {
    const fetchAppointments = async () => {
      if (!doctor) return;
      try {
        const res = await axios.get('/docappoinment', {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('Appointments:', res.data);
        const myAppointments = res.data.filter(
          appo => String(appo.doctorId?._id) === String(doctor._id)
        );

        setAppointments(myAppointments);
      } catch (err) {
        console.error('Error fetching appointments:', err);
        alert('Failed to fetch appointments.');
      }
    };

    fetchAppointments();
  }, [doctor, token]);

  const handleDelete = async appointmentId => {
    if (!window.confirm('Are you sure you want to delete this appointment?'))
      return;
    try {
      await axios.delete(`/docappoinment/${appointmentId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAppointments(prev => prev.filter(appo => appo._id !== appointmentId));
      alert('Appointment deleted successfully');
    } catch (err) {
      console.error(err);
      alert('Failed to delete appointment');
    }
  };

  const handleComplete = async appointmentId => {
    try {
      await axios.patch(
        `/docappoinment/${appointmentId}`,
        { status: 'completed' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAppointments(prev =>
        prev.map(appo =>
          appo._id === appointmentId ? { ...appo, status: 'completed' } : appo
        )
      );
      alert('Appointment marked as completed');
    } catch (err) {
      console.error(err);
      alert('Failed to update appointment');
    }
  };

  if (!doctor) return <div>Loading dashboard...</div>;

  return (
    <div className="doctor-dashboard">
      <Navbar />
      <div className="doctor-dashboard-container">
        <div className="left-panel">
          <h1>Dashboard</h1>
          <div className="profile-1">
            <img src={doctor.image} alt="doctor" />
          </div>
          <h1 className="name-1">{doctor.fullname}</h1>
          <p>
            <p>{doctor.email}</p>
          </p>
          <p>
            <p>{doctor.job}</p>
          </p>
          <p>
            <p>{doctor.opd}</p>
          </p>
          <div className="quick-actions-1">
            <button onClick={() => setShowChangePassword(prev => !prev)}>
              🔒 {showChangePassword ? 'Close' : 'Change Password'}
            </button>
          </div>
        </div>

        <div className="dashboard-right-content-1">
          <h3>Your Appointments</h3>

          {appointments.length === 0 ? (
            <p>No appointments yet.</p>
          ) : (
            <ul className="appointment-list-1">
              {appointments.map(appo => (
                <li
                  key={appo._id}
                  className={`appointment-item ${
                    appo.status === 'completed' ? 'completed' : ''
                  }`}
                >
                  <strong>Patient:</strong>{' '}
                  {appo.patientId?.fullname || appo.patientName || 'Unknown'}
                  <br />
                  <strong>Date:</strong>{' '}
                  {new Date(appo.date).toLocaleDateString()}
                  <br />
                  <strong>Time:</strong> {appo.time}
                  <br />
                  <strong>Token No:</strong> {appo.tokenNo}
                  <br />
                  <strong>Status:</strong> {appo.status || 'pending'}
                  <br />
                  <button
                    onClick={() => handleComplete(appo._id)}
                    disabled={appo.status === 'completed'}
                  >
                    Complete
                  </button>
                  <button onClick={() => handleDelete(appo._id)}>Delete</button>
                </li>
              ))}
            </ul>
          )}

          {showChangePassword && (
            <div className="change-password">
              <h3>Change Password</h3>
              <form
                onSubmit={async e => {
                  e.preventDefault();
                  if (newPassword !== confirmPassword) {
                    alert('Passwords do not match');
                    return;
                  }

                  try {
                    const res = await axios.post(
                      '/change-password',
                      {
                        email: doctor.email,
                        currentPassword,
                        newPassword,
                      },
                      {
                        headers: { Authorization: `Bearer ${token}` },
                      }
                    );
                    alert(res.data.message || 'Password updated');
                    setShowChangePassword(false);
                    setCurrentPassword('');
                    setNewPassword('');
                    setConfirmPassword('');
                  } catch (err) {
                    alert(
                      err.response?.data?.message || 'Error changing password'
                    );
                  }
                }}
              >
                <label>
                  Current Password:
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={e => setCurrentPassword(e.target.value)}
                    required
                  />
                </label>
                <label>
                  New Password:
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    required
                  />
                </label>
                <label>
                  Confirm Password:
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />
                </label>
                <button type="submit">Update Password</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
