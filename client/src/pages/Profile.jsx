import React from 'react';
import Page from '../components/Layout/Page';
import ProfileTabs from '../components/Profile/ProfileTabs';

export default function Profile() {
  return (
    <Page>
      <h1 className='page-title mb-5'>My Profile</h1>
      <ProfileTabs />
    </Page>
  );
}
