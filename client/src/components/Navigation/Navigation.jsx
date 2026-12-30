import React, { useContext } from 'react';
import { Container, Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import LogoutButton from '../LogoutButton';

export default function Navigation() {
  const { isAuth } = useContext(AuthContext);

  return (
    <Navbar className='site-nav' collapseOnSelect expand='lg'>
      <Container>
        <Navbar.Brand as={Link} to='/'>
          <img height='34' alt='Kick-Tout' src='/assets/images/kick-tout.gif' />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls='site-menu' />
        <Navbar.Collapse id='site-menu' className='justify-content-end'>
          <Nav>
            <Nav.Link as={Link} to='/feed'>Browse</Nav.Link>
            {isAuth ? (
              <>
                <Nav.Link as={Link} to='/create-post'>Add Post</Nav.Link>
                <Nav.Link as={Link} to='/my-posts'>My Posts</Nav.Link>
                <Nav.Link as={Link} to='/favorites'>My Favorites</Nav.Link>
                <NavDropdown title='My Account' id='account-menu' align='end'>
                  <NavDropdown.Item as={Link} to='/profile'>Profile</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <LogoutButton />
                </NavDropdown>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to='/'>Log In</Nav.Link>
                <Nav.Link as={Link} to='/signup'>Sign Up</Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
