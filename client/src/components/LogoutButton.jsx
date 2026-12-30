import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import { Button } from 'react-bootstrap';
import '../App.css';

function LogoutButton() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <Button
        onClick={() => {
          logout().then(() => navigate('/'));
        }}
        variant="dark">
        Logout
      </Button>
    </div>
  );
}

export default LogoutButton;
