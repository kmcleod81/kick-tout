import React from 'react';
import { Card } from 'react-bootstrap';

const formatPrice = (value) => {
  const number = Number(value);
  return `$${Number.isNaN(number) ? value : number.toLocaleString('en-US')}`;
};

// A shoe's photo, name and details. Buttons and links go in as children, and
// photoAction is drawn on top of the photo.
export default function ShoeCard({ post, photoAction, children }) {
  const details = [post.brand, post.size && `Size ${post.size}`, post.shoeCondition];

  return (
    <Card as='article' className='shoe'>
      <div className='shoe-photo'>
        {post.photoSrc ? <img src={post.photoSrc} alt={post.name} /> : 'No photo'}
      </div>
      {photoAction}
      <h2 className='shoe-name'>{post.name}</h2>
      <p className='shoe-detail'>{details.filter(Boolean).join(' · ')}</p>
      <p className='shoe-price'>{formatPrice(post.value)}</p>
      {post.type && <p className='shoe-detail'>{post.type}</p>}
      {children && <div className='shoe-actions'>{children}</div>}
    </Card>
  );
}
