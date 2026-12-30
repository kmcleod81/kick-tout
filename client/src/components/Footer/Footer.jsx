import React from 'react';
import { Container } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className='site-footer'>
      <Container>© {new Date().getFullYear()} Kick-Tout</Container>
    </footer>
  );
}
