import { Outlet, Navigate } from 'react-router-dom';

const PriviteRoute = () => {
  return localStorage.getItem('token') ? <Outlet /> : <Navigate to="/login" />;
};

export default PriviteRoute;
