import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import API from '../../utils/API';
import ShoeCard from '../ShoeCard/ShoeCard';
import SellerProfile from '../../pages/SellerProfile';

export default function FavoritesBar() {
  // null until the favorites have loaded
  const [favorites, setFavorites] = useState(null);
  const [sellerId, setSellerId] = useState(null);

  useEffect(() => {
    axios
      .get('/api/auth/user_data')
      .then((user) => API.getFavorites(user.data.id))
      .then((response) => setFavorites(response.data))
      .catch((err) => console.log(err));
  }, []);

  if (sellerId) {
    return (
      <SellerProfile sellerId={sellerId} handleBackToFeed={() => setSellerId(null)} />
    );
  }

  return (
    <>
      <div className='page-head'>
        <h1 className='page-title'>My Favorites</h1>
      </div>
      {favorites?.length === 0 && (
        <p className='empty'>
          You haven't saved any shoes yet. <Link to='/feed'>Browse shoes</Link>
        </p>
      )}
      <div className='shoe-grid'>
        {favorites?.map((post) => (
          <ShoeCard key={post.id} post={post}>
            <button
              type='button'
              className='text-button'
              onClick={() => {
                setSellerId(post.UserId);
                window.scrollTo(0, 0);
              }}
            >
              View seller
            </button>
          </ShoeCard>
        ))}
      </div>
    </>
  );
}
