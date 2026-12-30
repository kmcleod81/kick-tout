import React from 'react';
import { Link } from 'react-router-dom';
import Page from '../components/Layout/Page';
import SignupForm from '../components/SignUp/SignupForm';

export default function Signup() {
  return (
    <Page>
      <div className='narrow'>
        <h1 className='page-title'>Create your account</h1>
        <p className='page-note mb-4'>
          Already have one? <Link to='/'>Log in</Link>
        </p>
        <SignupForm />
      </div>
    </Page>
  );
}
