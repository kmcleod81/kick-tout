import React, { useState, useEffect } from 'react';
import Axios from 'axios';

export const AuthContext = React.createContext();

export const AuthProvider = ({ children }) => {
  // null until the server has told us whether the user is logged in
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    Axios.get('/api/auth/user_data')
      .then((response) => setIsAuth(Boolean(response.data.email)))
      .catch(() => setIsAuth(false));
  };

  const logout = () => {
    return Axios.get('/api/auth/logout')
      .then(() => setIsAuth(false))
      .catch((err) => console.log(err));
  };

  return (
    <AuthContext.Provider value={{ isAuth, setIsAuth, checkAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
