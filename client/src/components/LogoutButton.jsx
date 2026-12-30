import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { NavDropdown } from 'react-bootstrap';
import { AuthContext } from '../AuthContext';

export default function LogoutButton() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <NavDropdown.Item
      as='button'
      type='button'
      onClick={() => logout().then(() => navigate('/'))}
    >
      Log out
    </NavDropdown.Item>
  );
}
