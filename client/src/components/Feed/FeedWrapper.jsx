import React, { useState } from 'react';
import CardContainer from './CardContainer';
import SellerProfile from '../../pages/SellerProfile';

// Shows the feed, or a seller's profile once one has been picked
export default function FeedWrapper() {
  const [sellerId, setSellerId] = useState(null);

  if (sellerId) {
    return (
      <SellerProfile sellerId={sellerId} handleBackToFeed={() => setSellerId(null)} />
    );
  }

  return (
    <CardContainer
      getSellerId={(e) => {
        setSellerId(e.currentTarget.dataset.userid);
        window.scrollTo(0, 0);
      }}
    />
  );
}
