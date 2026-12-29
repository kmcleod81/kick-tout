import React from 'react';
import { Container } from 'react-bootstrap';
import '../App.css';

import '../components/Feed/feed.css';

import FeedWrapper from '../components/Feed/FeedWrapper';
import Navigation from '../components/Navigation/Navigation';
import Footer from '../components/Footer/Footer';

function Feed() {
  return (
    <div className='feedBody'>
      <Navigation />

      <Container className='fluid'>
        <FeedWrapper />
      </Container>

      <Footer className='footer' />
      {/* please dont delete, removes white space */}
      <div className='pb-5'></div>
    </div>
  );
}

export default Feed;
