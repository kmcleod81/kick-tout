import React, { Component } from 'react';
import { Container, Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import LogoutButton from '../LogoutButton';

import './Navigation.css';

export class Navigation extends React.Component {
  static contextType = AuthContext;

  render() {
    return (
      <div>
        <Navbar className="navGlow" collapseOnSelect expand="lg" bg="dark" variant="dark">
          <Container fluid>
          <Navbar.Brand as={Link} to='/'>
            <img
              className='logo'
              id="glow"
              height='40'
              alt='logo'
              src='../assets/images/kick-tout-white.gif'
            />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls='basic-navbar-nav' />
          <Navbar.Collapse className='justify-content-end'>
            <Nav className='justify-content-end'>
              <Nav.Link as={Link} to='/feed' id="glow" className='text-white'>
                Feed
              </Nav.Link>
              {this.context.isAuth ? (
                <>
                  <Nav.Link as={Link} to='/create-post' id="glow" className='text-white'>
                    Add Post
                  </Nav.Link>
                  <Nav.Link as={Link} to='/my-posts' id="glow" className='text-white'>
                    My Posts
                  </Nav.Link>
                  <Nav.Link as={Link} to='/favorites' id="glow" className='text-white'>
                    My Favorites
                  </Nav.Link>
                  <NavDropdown
                    title='My Account'
                    id='basic-nav-dropdown'
                    align='end'
                    className='text-white'
                  >
                    <NavDropdown.Item as={Link} to='/profile' id="glow" className='text-dark'>
                      Profile
                    </NavDropdown.Item>
                    <NavDropdown.Divider />
                    <NavDropdown.Item>
                      <LogoutButton />
                    </NavDropdown.Item>
                  </NavDropdown>
                </>
              ) : (
                <>
                  <Nav.Link as={Link} to='/' id="glow" className='text-white'>
                    Log In
                  </Nav.Link>
                  <Nav.Link as={Link} to='/signup' id="glow" className='text-white'>
                    Sign Up
                  </Nav.Link>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
          </Container>
        </Navbar>
      </div>
    );
  }
}

export default Navigation;
