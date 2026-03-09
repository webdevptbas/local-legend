import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from './AuthContext';

const PrivateRoute = ({ component: Component }) => {
  const { admin } = useAuth();
  return admin ? <Component /> : <Navigate to="/admin/login" />;
};

export default PrivateRoute;
