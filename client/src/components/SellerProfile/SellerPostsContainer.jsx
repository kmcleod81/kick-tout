import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import API from '../../utils/API';
import ShoeCard from '../ShoeCard/ShoeCard';

export default function SellerPostsContainer({ userId, firstName, email }) {
  const { isAuth } = useContext(AuthContext);
  const [sellerPosts, setSellerPosts] = useState([]);

  useEffect(() => {
    API.getPostsByUser(userId)
      .then((posts) => setSellerPosts(posts.data))
      .catch((err) => console.log(err));
  }, [userId]);

  return (
    <div className='shoe-grid'>
      {sellerPosts.map((post) => (
        <ShoeCard key={post.id} post={post}>
          {isAuth ? (
            <a
              className='text-button'
              href={`mailto:${email}?subject=${encodeURIComponent(post.name)}`}
            >
              Contact {firstName}
            </a>
          ) : (
            <Link className='text-button' to='/'>Log in to contact {firstName}</Link>
          )}
        </ShoeCard>
      ))}
    </div>
  );
}
