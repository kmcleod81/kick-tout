import React, { Component } from 'react';
import { Container, Navbar } from 'react-bootstrap';
import '../Navigation/Navigation.css';

export class Footer extends React.Component {
  render() {
    return (
      <div>
        <Navbar className="footer" sticky="bottom" bg="dark" variant="dark">
          <Container fluid>
          <Navbar.Brand>
            Kick-Tout 2020 ©
          </Navbar.Brand>
          </Container>
        </Navbar>
      </div>
    );
  }
}

export default Footer;
