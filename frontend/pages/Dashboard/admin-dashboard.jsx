import { useEffect, useState } from 'react';
import axios from '../../utilis/axios';
import './admin-dashboard.css';
import Navbar from '../../components/NavBar/navbar';

const Admindash = () => {
  const [admin, setAdmin] = useState([]);
  const [doc, setDoc] = useState([]);
  const [Ser, setSer] = useState([]);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddService, setshowAddService] = useState(false);
  const [showDoctorAppo, setshowDoctorAppo] = useState(false);
  const [showServiceAppo, setshowServiceAppo] = useState(false);
  const [showchangepassword, setshowchangepassword] = useState(false);
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [bookedAppointments, setBookedAppointments] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');

  const [formData, setFormData] = useState({
    fullname: '',
    password: '',
    job: '',
    degree: '',
    speciality: '',
    opd: '',
    description: '',
    area: '',
    qualification: '',
    experience: '',
    place: '',
    language: '',
    email: '',
    image: '',
  });

  const [serviceData, setserviceData] = useState({
    name: '',
    description: '',
    image: '',
    keyfeatures: '',
    benefits: '',
    opd: '',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [message, setMessage] = useState('');

  const getAdmin = async () => {
    try {
      const response = await axios.get('/admin');
      setAdmin(response.data);
    } catch (error) {
      console.error('Error fetching admin:', error);
    }
  };

  const getDoc = async () => {
    try {
      const response = await axios.get('/doctor');
      setDoc(response.data);
    } catch (error) {
      console.error('Error fetching doctors:', error);
    }
  };

  const getSer = async () => {
    try {
      const response = await axios.get('/service');
      setSer(response.data);
    } catch (error) {
      console.error('Error fetching service:', error);
    }
  };

  const getBookedAppointments = async () => {
    setSearchTriggered(true);
    if (!selectedDoctor || !selectedDate) {
      setMessage('❗ Please select both doctor and date');
      return;
    }

    try {
      const response = await axios.get('/docappoinment/booked', {
        params: { doctorId: selectedDoctor, date: selectedDate },
      });
      setBookedAppointments(response.data);
      setMessage('✅ Booked appointments fetched');
    } catch (error) {
      console.error('Error fetching booked appointments:', error);
      setMessage('❌ Failed to fetch booked appointments');
    }
  };

  const getBookedAppointmentsser = async () => {
    setSearchTriggered(true);
    if (!selectedService || !selectedDate) {
      setMessage('❗ Please select both doctor and date');
      return;
    }

    try {
      const response = await axios.get('/serappoinment/booked', {
        params: { serviceId: selectedService, date: selectedDate },
      });
      setBookedAppointments(response.data);
      setMessage('✅ Booked appointments fetched');
    } catch (error) {
      console.error('Error fetching booked appointments:', error);
      setMessage('❌ Failed to fetch booked appointments');
    }
  };

  useEffect(() => {
    getAdmin();
    getDoc();
    getSer();
  }, []);

  useEffect(() => {
    setBookedAppointments([]);
    setSearchTriggered(false);
  }, [selectedDoctor, selectedDate, selectedService]);

  const handleInputChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInputService = e => {
    const { name, value } = e.target;
    setserviceData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddDoctorSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      await axios.post('/doctor', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage('✅ Doctor added successfully!');
      setFormData({
        fullname: '',
        password: '',
        job: '',
        degree: '',
        speciality: '',
        opd: '',
        description: '',
        area: '',
        qualification: '',
        experience: '',
        place: '',
        language: '',
        email: '',
        image: '',
      });
    } catch (error) {
      console.error(
        '❌ Add doctor error:',
        error?.response?.data || error.message
      );
      setMessage('❌ Failed to add doctor');
    }
  };

  const handleAddServiceSubmit = async e => {
    e.preventDefault();
    const token = localStorage.getItem('token');

    try {
      await axios.post('/service', serviceData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage('✅ Service added successfully!');
      setserviceData({
        name: '',
        description: '',
        image: '',
        keyfeatures: '',
        benefits: '',
        opd: '',
      });
    } catch (error) {
      console.error(
        '❌ Add service error:',
        error?.response?.data || error.message
      );
      setMessage('❌ Failed to add service');
    }
  };

  const handlePasswordInput = e => {
    const { name, value } = e.target;
    setPasswordData(prev => ({ ...prev, [name]: value }));
  };

  const onuplode = async e => {
    const file = e.target.files[0];
    const imageData = new FormData();
    imageData.append('doctor', file);

    try {
      const response = await axios.post('http://localhost:8000/img', imageData);
      setFormData(prev => ({
        ...prev,
        image: response.data.url,
      }));
      setMessage('✅ Image uploaded successfully!');
    } catch (error) {
      console.error('❌ Image upload failed', error);
      setMessage('❌ Failed to upload image.');
    }
  };

  const onuplodeService = async e => {
    const file = e.target.files[0];
    const imageData = new FormData();
    imageData.append('service', file);

    try {
      const response = await axios.post(
        'http://localhost:8000/image',
        imageData
      );
      setserviceData(prev => ({
        ...prev,
        image: response.data.url,
      }));
      setMessage('✅ Image uploaded successfully!');
    } catch (error) {
      console.error('❌ Image upload failed', error);
      setMessage('❌ Failed to upload image.');
    }
  };

  const handleChangePassword = async e => {
    e.preventDefault();

    const { currentPassword, newPassword, confirmPassword } = passwordData;

    if (newPassword !== confirmPassword) {
      setMessage('❌ New passwords do not match.');
      return;
    }

    try {
      const res = await axios.post('/admin/change-password', {
        currentPassword,
        newPassword,
      });
      setMessage('✅ Password changed successfully!');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
    } catch (error) {
      setMessage('❌ Failed to change password.');
      console.error(error);
    }
  };

  const handleDeleteDoctor = async doctorId => {
    if (!window.confirm('Are you sure you want to delete this doctor?')) return;
    try {
      await axios.delete(`/doctor/${doctorId}`);
      setMessage('✅ Doctor deleted successfully');
      getDoc();
    } catch (error) {
      console.error('❌ Error deleting doctor:', error);
      setMessage('❌ Failed to delete doctor');
    }
  };

  const handleDeleteService = async serviceId => {
    if (!window.confirm('Are you sure you want to delete this service?'))
      return;
    try {
      await axios.delete(`/service/${serviceId}`);
      setMessage('✅ Service deleted successfully');
      getSer();
    } catch (error) {
      console.error('❌ Error deleting service:', error);
      setMessage('❌ Failed to delete service');
    }
  };
  return (
    <div className="admin">
      <Navbar />
      <div className="admin-dashboard-container">
        <div className="admin-dashboard">
          <h1>DASHBOARD</h1>
          {admin.map((item, index) => (
            <div className="profile-3" key={index}>
              <img src={item.image} alt="Admin" />
              <p>{item.email}</p>
            </div>
          ))}

          <div className="quick-actions">
            <button onClick={() => setShowAddDoctor(!showAddDoctor)}>
              ➕ {showAddDoctor ? 'Close Add Doctor' : 'Add New Doctor'}
            </button>
            <button onClick={() => setshowAddService(!showAddService)}>
              ➕ {showAddService ? 'Close Add Service' : 'Add New Service'}
            </button>
            <button onClick={() => setshowDoctorAppo(!showDoctorAppo)}>
              📋
              {showDoctorAppo
                ? 'Close Doctor Appointments'
                : 'View Doctor Appointments'}
            </button>
            <button onClick={() => setshowServiceAppo(!showServiceAppo)}>
              📋
              {showServiceAppo
                ? 'Close Service Appointments'
                : 'View Service Appointments'}
            </button>
            <button onClick={() => setshowchangepassword(!showchangepassword)}>
              🔒 {showchangepassword ? 'Close' : 'Change Password'}
            </button>
          </div>
        </div>

        <div className="dashboard-right-content">
          {showAddDoctor && (
            <div className="add-doctor-form">
              <h2>Add Doctor</h2>
              <form onSubmit={handleAddDoctorSubmit}>
                <input
                  type="text"
                  name="fullname"
                  placeholder="Full Name"
                  value={formData.fullname}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="job"
                  placeholder="Job Title"
                  value={formData.job}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="degree"
                  placeholder="Degree"
                  value={formData.degree}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="speciality"
                  placeholder="Speciality"
                  value={formData.speciality}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="opd"
                  placeholder="OPD Time"
                  value={formData.opd}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={formData.description}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="area"
                  placeholder="Area"
                  value={formData.area}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="qualification"
                  placeholder="Qualification"
                  value={formData.qualification}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="experience"
                  placeholder="Experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="place"
                  placeholder="Place"
                  value={formData.place}
                  onChange={handleInputChange}
                />
                <input
                  type="text"
                  name="language"
                  placeholder="Languages Spoken"
                  value={formData.language}
                  onChange={handleInputChange}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <label>Image:</label>
                <input type="file" onChange={onuplode} />
                <button type="submit">Submit</button>
              </form>
              {message && <p className="form-message">{message}</p>}
            </div>
          )}

          {showAddService && (
            <div className="add-service-form">
              <h2>Add Service</h2>
              <form onSubmit={handleAddServiceSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Service Name"
                  value={serviceData.name}
                  onChange={handleInputService}
                  required
                />
                <input
                  type="text"
                  name="keyfeatures"
                  placeholder="Key features"
                  value={serviceData.keyfeatures}
                  onChange={handleInputService}
                />
                <input
                  type="text"
                  name="benefits"
                  placeholder="Benefits"
                  value={serviceData.benefits}
                  onChange={handleInputService}
                />
                <input
                  type="text"
                  name="opd"
                  placeholder="OPD Days"
                  value={serviceData.opd}
                  onChange={handleInputService}
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={serviceData.description}
                  onChange={handleInputService}
                />
                <label>Image:</label>
                <input type="file" onChange={onuplodeService} />
                <button type="submit">Submit</button>
              </form>
              {message && <p className="form-message">{message}</p>}
            </div>
          )}

          {showDoctorAppo && (
            <div className="booked-appointments-section">
              <h2>View Booked Tokens</h2>

              <select
                value={selectedDoctor}
                onChange={e => setSelectedDoctor(e.target.value)}
              >
                <option value="">Select Doctor</option>
                {doc.map(doctor => (
                  <option key={doctor._id} value={doctor._id}>
                    {doctor.fullname}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
              />

              <button onClick={getBookedAppointments}>Get Appointments</button>

              {bookedAppointments.length > 0 && (
                <div className="appointments-list">
                  <h3>Appointments for selected date</h3>
                  <ul>
                    {bookedAppointments.map((appointment, index) => (
                      <li key={index}>
                        <b>Patient:</b> {appointment.patientName || 'N/A'}{' '}
                        <br />
                        <b>Time:</b> {appointment.time || 'N/A'} <br />
                        <b>Status:</b> {appointment.status || 'Booked'}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {searchTriggered && bookedAppointments.length === 0 && (
                <p>No booked tokens yet.</p>
              )}

              {message && <p className="form-message">{message}</p>}
            </div>
          )}

          {showServiceAppo && (
            <div className="booked-appointments-section">
              <h2>View Booked Tokens</h2>

              <select
                value={selectedService}
                onChange={e => setSelectedService(e.target.value)}
              >
                <option value="">Select Service</option>
                {Ser.map(service => (
                  <option key={service._id} value={service._id}>
                    {service.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={selectedDate}
                onChange={e => setSelectedDate(e.target.value)}
              />

              <button onClick={getBookedAppointmentsser}>
                Get Appointments
              </button>

              {bookedAppointments.length > 0 && (
                <div className="appointments-list">
                  <h3>Appointments for selected date</h3>
                  <ul>
                    {bookedAppointments.map((appointment, index) => (
                      <li key={index}>
                        <b>Patient:</b> {appointment.patientName || 'N/A'}{' '}
                        <br />
                        <b>Time:</b> {appointment.time || 'N/A'} <br />
                        <b>Status:</b> {appointment.status || 'Booked'}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {searchTriggered && bookedAppointments.length === 0 && (
                <p>No booked tokens yet.</p>
              )}

              {message && <p className="form-message">{message}</p>}
            </div>
          )}

          {showchangepassword && (
            <div className="change-password-form">
              <h2>Change Password</h2>
              <form onSubmit={handleChangePassword}>
                <input
                  type="password"
                  name="currentPassword"
                  placeholder="Current Password"
                  value={passwordData.currentPassword}
                  onChange={handlePasswordInput}
                  required
                />
                <input
                  type="password"
                  name="newPassword"
                  placeholder="New Password"
                  value={passwordData.newPassword}
                  onChange={handlePasswordInput}
                  required
                />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm New Password"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordInput}
                  required
                />
                <button type="submit">Change Password</button>
              </form>
              {message && <p className="form-message">{message}</p>}
            </div>
          )}

          <h1>Doctors</h1>
          <div className="doctor">
            {doc.map((item, index) => (
              <div className="card" key={index}>
                <img src={item.image} alt={item.fullname} />
                <p>{item.fullname}</p>
                <h4>{item.job}</h4>
                <div className="more-doc">
                  <button onClick={() => handleDeleteDoctor(item._id)}>
                    🗑 Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="service-container">
            <h1>Services</h1>
            {Ser.map((item, index) => (
              <div className="service" key={index}>
                <div className="service-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="service-content">
                  <p>{item.name}</p>
                  <h4>{item.description}</h4>
                  <div className="more-doc">
                    <button onClick={() => handleDeleteService(item._id)}>
                      🗑 Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admindash;
