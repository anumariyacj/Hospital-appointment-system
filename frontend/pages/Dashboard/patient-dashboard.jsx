import { useEffect, useState } from 'react';
import axios from '../../utilis/axios';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/NavBar/navbar';
import './patient-dashboard.css';

const PatientDashboard = () => {
  const [user, setUser] = useState(null);
  const [showDoctorAppo, setShowDoctorAppo] = useState(false);
  const [showServiceAppo, setShowServiceAppo] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [doctorAppointments, setDoctorAppointments] = useState([]);
  const [serviceAppointments, setServiceAppointments] = useState([]);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCompletedDoctorAppo, setShowCompletedDoctorAppo] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        if (!token) {
          alert('No token found. Please log in.');
          navigate('/');
          return;
        }

        const response = await axios.get('/user', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const decoded = JSON.parse(atob(token.split('.')[1]));
        const currentUser = response.data.find(u => u.email === decoded.email);

        if (!currentUser) throw new Error('User not found');

        setUser(currentUser);
      } catch (error) {
        console.error('Error fetching user:', error);
        alert('Failed to load dashboard. Please log in again.');
        navigate('/');
      }
    };

    fetchUser();
  }, [token, navigate]);

  useEffect(() => {
    const fetchDoctorAppointments = async () => {
      try {
        const response = await axios.get('/docappoinment', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userAppointments = response.data.filter(
          appo =>
            (appo.patientId &&
              String(appo.patientId._id) === String(user._id)) ||
            appo.patientName === user.fullname
        );

        setDoctorAppointments(userAppointments);
      } catch (error) {
        console.error('Error fetching doctor appointments:', error);
        alert('Failed to fetch doctor appointments.');
      }
    };

    if ((showDoctorAppo || showCompletedDoctorAppo) && user) {
      fetchDoctorAppointments();
    }
  }, [showDoctorAppo, showCompletedDoctorAppo, user, token]);

  useEffect(() => {
    const fetchServiceAppointments = async () => {
      try {
        const response = await axios.get('/serappoinment', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userAppointments = response.data.filter(
          appo =>
            String(appo.patientId?._id || appo.patientId) === String(user._id)
        );

        setServiceAppointments(userAppointments);
      } catch (error) {
        console.error('Error fetching service appointments:', error);
        alert('Failed to fetch service appointments.');
      }
    };

    if (showServiceAppo && user) fetchServiceAppointments();
  }, [showServiceAppo, user, token]);

  const patientImages = {
    Male: '1760335596588.jpg',
    Female: '1760335596610.jpg',
    Other: 'R.png',
  };

  const getPatientImage = gender =>
    patientImages[gender] || patientImages['Other'];

  if (!user) return <div>Loading dashboard...</div>;

  return (
    <div className="patient">
      <Navbar />
      <div className="patient-dashboard-container">
        <div className="patient-dashboard">
          <h1>DASHBOARD</h1>
          <div className="profile">
            <img src={getPatientImage(user.gender)} alt="User" />
          </div>
          <h1 className="name">{user.fullname}</h1>

          <div className="quick-actions">
            <button onClick={() => setShowDoctorAppo(prev => !prev)}>
              📋{' '}
              {showDoctorAppo
                ? 'Close Doctor Appointments'
                : 'View Doctor Appointments'}
            </button>
            <button onClick={() => setShowServiceAppo(prev => !prev)}>
              📋{' '}
              {showServiceAppo
                ? 'Close Service Appointments'
                : 'View Service Appointments'}
            </button>
            <button onClick={() => setShowCompletedDoctorAppo(prev => !prev)}>
              📋{' '}
              {showCompletedDoctorAppo
                ? 'Close Completed Appointments'
                : 'View Completed Appointments'}
            </button>
            <button onClick={() => setShowChangePassword(prev => !prev)}>
              🔒 {showChangePassword ? 'Close' : 'Change Password'}
            </button>
          </div>
        </div>

        <div className="dashboard-right-content">
          <div className="user-profile">
            <h3>Your Profile Details</h3>
            <p>
              <strong>Name:</strong> {user.fullname}
            </p>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>DOB:</strong>{' '}
              {new Date(user.dateofbirth).toLocaleDateString()}
            </p>
            <p>
              <strong>Gender:</strong> {user.gender}
            </p>
            <p>
              <strong>Phone No:</strong> {user.phonenumber}
            </p>
            <p>
              <strong>Address:</strong>{' '}
              {[
                user.address.housename,
                user.address.street,
                user.address.city,
                user.address.state,
                user.address.pincode,
              ]
                .filter(Boolean)
                .join(', ')}
            </p>
          </div>

          {showDoctorAppo && (
            <div className="appointments-list">
              <h3>Your Doctor Appointments</h3>
              {doctorAppointments.filter(appo => appo.status !== 'completed')
                .length === 0 ? (
                <p>No pending appointments found.</p>
              ) : (
                <ul>
                  {doctorAppointments
                    .filter(appo => appo.status !== 'completed')
                    .map(appo => (
                      <li key={appo._id} className="appointment-item">
                        <strong>Doctor:</strong>{' '}
                        {appo.doctorId?.fullname || 'Unknown'} <br />
                        <strong>Date:</strong>{' '}
                        {new Date(appo.date).toLocaleDateString()} <br />
                        <strong>Time:</strong> {appo.time} <br />
                        <strong>Token No:</strong> {appo.tokenNo}
                        <button
                          className="delete-btn"
                          onClick={async () => {
                            if (
                              window.confirm(
                                'Are you sure you want to delete this appointment?'
                              )
                            ) {
                              try {
                                await axios.delete(
                                  `/docappoinment/${appo._id}`,
                                  {
                                    headers: {
                                      Authorization: `Bearer ${token}`,
                                    },
                                  }
                                );
                                setDoctorAppointments(prev =>
                                  prev.filter(a => a._id !== appo._id)
                                );
                                alert('Appointment deleted successfully');
                              } catch (err) {
                                alert('Failed to delete appointment');
                              }
                            }
                          }}
                        >
                          🗑️ Delete
                        </button>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          )}

          {showServiceAppo && (
            <div className="appointments-list">
              <h3>Your Service Appointments</h3>
              {serviceAppointments.length === 0 ? (
                <p>No appointments found.</p>
              ) : (
                <ul>
                  {serviceAppointments.map(appo => (
                    <li key={appo._id} className="appointment-item">
                      <strong>Service:</strong>{' '}
                      {appo.serviceId?.name || 'Unknown'} <br />
                      <strong>Date:</strong>{' '}
                      {new Date(appo.date).toLocaleDateString()} <br />
                      <strong>Time:</strong> {appo.time} <br />
                      <strong>Token No:</strong> {appo.tokenNo}
                      <button
                        className="delete-btn"
                        onClick={async () => {
                          if (
                            window.confirm(
                              'Are you sure you want to delete this appointment?'
                            )
                          ) {
                            try {
                              await axios.delete(`/serappoinment/${appo._id}`, {
                                headers: { Authorization: `Bearer ${token}` },
                              });
                              setServiceAppointments(prev =>
                                prev.filter(a => a._id !== appo._id)
                              );
                              alert('Appointment deleted successfully');
                            } catch (err) {
                              alert('Failed to delete appointment');
                            }
                          }
                        }}
                      >
                        🗑️ Delete
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {showCompletedDoctorAppo && (
            <div className="appointments-list">
              <h3>Completed Doctor Appointments</h3>
              {doctorAppointments.filter(appo => appo.status === 'completed')
                .length === 0 ? (
                <p>No completed appointments found.</p>
              ) : (
                <ul>
                  {doctorAppointments
                    .filter(appo => appo.status === 'completed')
                    .map(appo => (
                      <li key={appo._id} className="appointment-item completed">
                        <strong>Doctor:</strong>{' '}
                        {appo.doctorId?.fullname || 'Unknown'} <br />
                        <strong>Date:</strong>{' '}
                        {new Date(appo.date).toLocaleDateString()} <br />
                        <strong>Time:</strong> {appo.time} <br />
                        <strong>Token No:</strong> {appo.tokenNo} <br />
                        <strong>Status:</strong> {appo.status} <br />
                      </li>
                    ))}
                </ul>
              )}
            </div>
          )}

          {showChangePassword && (
            <div className="change-password">
              <h3>Change Password</h3>
              <form
                onSubmit={async e => {
                  e.preventDefault();
                  if (newPassword !== confirmPassword) {
                    alert('New passwords do not match!');
                    return;
                  }

                  try {
                    const res = await axios.post(
                      '/change-password',
                      {
                        email: user.email,
                        currentPassword,
                        newPassword,
                      },
                      {
                        headers: { Authorization: `Bearer ${token}` },
                      }
                    );
                    alert(res.data.message || 'Password changed successfully!');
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
                  Confirm New Password:
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    required
                  />
                </label>
                <button type="submit">Change Password</button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
