import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';

import { Container, Row, Col, Button } from 'react-bootstrap';

import CardContainer from '../Feed/CardContainer';
import Filter from '../Feed/Filter';
import UserGreeting from '../Feed/UserGreeting';
import SellerProfile from '../../pages/SellerProfile';
import pinPic from '../../images/greenPin.png';

function FeedWrapper(props) {
  const { isAuth } = useContext(AuthContext);
  // set a boolean state to control whether a profile is rendered or not
  const [viewProfile, setViewProfile] = useState(false);
  const [sellerId, setSellerId] = useState('');

  const getSellerId = (e) => {
    let id = e.currentTarget.dataset.userid;
    setSellerId(id);
    setViewProfile(true);
  };

  const handleBackToFeed = () => {
    setViewProfile(false);
  };

  return (
    <>
      {!viewProfile && (
        <Row className='mt-3'>
          {/* <Col sm={2}>
                  <Filter />
                </Col> */}
        </Row>
      )}

      <Row className='mypostBody justify-content-center mt-5'>
        <Col className='pb-5 mb-5'>
          {/* <Col sm={12}></Col> */}
          {!viewProfile && (
            <>
              <div className='greetBgd justify-content-center mt-3'>
                <img
                  className='mx-auto d-block'
                  src={pinPic}
                  style={{
                    backgroundColor: 'transparent',
                    height: 'auto',
                    width: '75px',
                    padding: '0',
                    marginBottom: '-10px',
                  }}
                ></img>
                <UserGreeting />
                <Col sm={12}>
                  <ul className='text-center my-4'>
                    <li className=''>Here you can view listed postings.</li>
                    {isAuth ? (
                      <>
                        <li className='mt-2'>
                          Click on the Favorite button to save a post to your
                          favorites page.
                        </li>
                        <li className='mt-2'>
                          If you'd like to make a purchase, click on the seller
                          profile to contact the poster.
                        </li>
                      </>
                    ) : (
                      <li className='mt-2'>
                        <Link to='/'>Log in</Link> or{' '}
                        <Link to='/signup'>sign up</Link> to save favorites,
                        contact sellers and post your own shoes.
                      </li>
                    )}
                    <li className='mt-2'>
                      Use the search bar to look for shoes by brand name.
                    </li>
                  </ul>
                </Col>
              </div>
              <CardContainer getSellerId={getSellerId} />
            </>
          )}
          {viewProfile && (
            <SellerProfile
              handleBackToFeed={handleBackToFeed}
              sellerId={sellerId}
            />
          )}
        </Col>
      </Row>
    </>
  );
}

export default FeedWrapper;
