import React from 'react';
import { Container } from 'react-bootstrap';
import Navigation from '../Navigation/Navigation';
import Footer from '../Footer/Footer';

// The menu, footer and spacing shared by every page
export default function Page({ children }) {
  return (
    <div className='page'>
      <Navigation />
      <Container as='main' className='page-main'>
        {children}
      </Container>
      <Footer />
    </div>
  );
}
