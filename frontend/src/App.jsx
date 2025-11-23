import './App.css';
import Home from '../pages/Home/home';
import { Route, Routes } from 'react-router-dom';
import Doctors from '../pages/Doctors/doctors';
import About from '../pages/About-us/aboutus';
import Service from '../pages/Service/service';
import DocDetail from '../pages/Doctor-detail/detail';
import SerDetail from '../pages/Service-detail/ser-detail';
import Login from '../pages/login-signup/login';
import Book from '../pages/Booking-doc/book';
import Serbook from '../pages/Booking-Ser/bookser';
import Admindash from '../pages/Dashboard/admin-dashboard';
import Doctordash from '../pages/Dashboard/doctor-dashboard';
import Patientdash from '../pages/Dashboard/patient-dashboard';
import PriviteRoute from '../components/priviteRoute';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DocDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Service />} />
        <Route path="/service/:id" element={<SerDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<Admindash />} />
        <Route path="/doctor-dashboard" element={<Doctordash />} />
        <Route path="/patient-dashboard" element={<Patientdash />} />

        <Route element={<PriviteRoute />}>
          <Route path="/doctor/:id/docappoinment" element={<Book />} />
          <Route path="/service/:id/serappoinment" element={<Serbook />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
