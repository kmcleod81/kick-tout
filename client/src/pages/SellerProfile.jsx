import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { AuthContext } from '../AuthContext';
import API from '../utils/API';
import SellerPostsContainer from '../components/SellerProfile/SellerPostsContainer';

export default function SellerProfile({ sellerId, handleBackToFeed }) {
  const { isAuth } = useContext(AuthContext);
  const [seller, setSeller] = useState(null);

  useEffect(() => {
    API.getProfile(sellerId)
      .then((profile) => setSeller(profile.data))
      .catch((err) => console.log(err));
  }, [sellerId]);

  return (
    <>
      <Button variant='outline-dark' onClick={handleBackToFeed}>
        Go Back
      </Button>
      {seller && (
        <>
          <div className='seller'>
            <img className='avatar' alt='' src={seller.profileImg || undefined} />
            <div className='seller-text'>
              <h1 className='page-title'>{seller.firstName} {seller.lastName}</h1>
              {seller.location && <p className='page-note'>{seller.location}</p>}
              {seller.bio && <p>{seller.bio}</p>}
              <p>
                {isAuth ? (
                  <a href={`mailto:${seller.email}`}>{seller.email}</a>
                ) : (
                  <Link to='/'>Log in to see contact details</Link>
                )}
              </p>
            </div>
          </div>
          <SellerPostsContainer
            userId={sellerId}
            firstName={seller.firstName}
            email={seller.email}
          />
        </>
      )}
    </>
  );
}
