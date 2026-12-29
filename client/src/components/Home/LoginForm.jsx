import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../AuthContext';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Axios from 'axios';
import { toast } from 'react-toastify';

const LoginForm = () => {
  const navigate = useNavigate();

  const { setIsAuth } = useContext(AuthContext);
  const emptyCreds = { emailInput: '', passwordInput: '' };
  const [formData, setFormData] = useState(emptyCreds);
  // const [credsAreInvalid, setCredsAreInvalid] = useState('')

  const handleInputChange = (event) => {
    event.preventDefault();
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const inputCreds = {
      email: formData.emailInput,
      password: formData.passwordInput,
    };
    login(inputCreds);
    setFormData(emptyCreds);
  };

  const login = (loginCreds) => {
    Axios.post('/api/auth/login', loginCreds)
      .then(() => {
        toast.success('Login Was Successful');
        // the home page redirects to the feed once the user is logged in
        setIsAuth(true);
      })
      .catch((err) => {
        console.log(err);
        toast.error('Invalid Credentials');
      });
  };

  return (
    <Form onSubmit={handleFormSubmit}>
      <Form.Group className='mb-3' controlId='emailInput'>
        <Form.Label>Email address</Form.Label>
        <Form.Control
          name='emailInput'
          type='email'
          placeholder='Enter email'
          value={formData.emailInput}
          onChange={handleInputChange}
        />
      </Form.Group>
      <Form.Group className='mb-3' controlId='inputPassword'>
        <Form.Label>Password</Form.Label>
        <Form.Control
          name='passwordInput'
          type='password'
          placeholder='Password'
          value={formData.passwordInput}
          onChange={handleInputChange}
        />
      </Form.Group>
      <Button
        className='m-1'
        type='submit'
        variant='dark'
      >
        Login
      </Button>
      <Button
        className='m-1'
        onClick={(e) => {
          e.preventDefault();
          navigate('/signup');
        }}
        variant='dark'
      >
        Signup
      </Button>
    </Form>
  );
};

export default LoginForm;
