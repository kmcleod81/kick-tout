import React, { useContext } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import { AuthProvider, AuthContext } from './AuthContext';
import Home from './pages/Home';
import Signup from './pages/Signup';
import Feed from './pages/Feed';
import Profile from './pages/Profile';
import CreatePost from './pages/CreatePost';
import MyPosts from './pages/MyPosts';
import Favorites from './pages/Favorites';

// Sends visitors who aren't logged in back to the home page
function PrivateRoute({ children }) {
  const { isAuth } = useContext(AuthContext);
  return isAuth ? children : <Navigate to='/' replace />;
}

function AppRoutes() {
  const { isAuth } = useContext(AuthContext);

  // Wait until we know if the user is logged in, so that refreshing a private
  // page doesn't send them away from it
  if (isAuth === null) return null;

  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/signup' element={<Signup />} />
      <Route path='/feed' element={<PrivateRoute><Feed /></PrivateRoute>} />
      <Route path='/profile' element={<PrivateRoute><Profile /></PrivateRoute>} />
      <Route path='/create-post' element={<PrivateRoute><CreatePost /></PrivateRoute>} />
      <Route path='/my-posts' element={<PrivateRoute><MyPosts /></PrivateRoute>} />
      <Route path='/favorites' element={<PrivateRoute><Favorites /></PrivateRoute>} />
      <Route path='*' element={<Navigate to='/' replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <ToastContainer position='top-right' />
    </AuthProvider>
  );
}
