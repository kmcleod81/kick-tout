import React, { useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Button, Row, Col } from 'react-bootstrap';
import { AuthContext } from '../AuthContext';
import Page from '../components/Layout/Page';
import ImgCarousel from '../components/Home/ImgCarousel';
import LoginForm from '../components/Home/LoginForm';

export default function Home() {
  const { isAuth } = useContext(AuthContext);

  if (isAuth) return <Navigate to='/feed' replace />;

  return (
    <Page>
      <Row className='gy-5 align-items-center'>
        <Col lg={5}>
          <h1 className='home-title'>Buy, sell and trade your kicks.</h1>
          <p className='page-note mb-4'>
            Find your next pair, or post the ones you're ready to part with.
          </p>
          <Button as={Link} to='/feed' variant='dark'>
            Browse Shoes
          </Button>
          <div className='home-login'>
            <h2>Log in</h2>
            <LoginForm />
          </div>
        </Col>
        <Col lg={{ span: 6, offset: 1 }} className='home-photos'>
          <ImgCarousel />
        </Col>
      </Row>
    </Page>
  );
}
