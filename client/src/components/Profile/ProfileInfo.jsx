import React from 'react';

export default function ProfileInfo({ firstName, lastName, email, location, bio }) {
  return (
    <dl className='facts'>
      <div><dt>Name</dt><dd>{firstName} {lastName}</dd></div>
      <div><dt>Email</dt><dd>{email}</dd></div>
      <div><dt>Location</dt><dd>{location}</dd></div>
      <div><dt>About me</dt><dd>{bio}</dd></div>
    </dl>
  );
}
