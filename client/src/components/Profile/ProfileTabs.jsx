import React, { useState, useEffect } from 'react';
import { Tab, Row, Col, Nav, Form } from 'react-bootstrap';
import API from '../../utils/API';
import axios from 'axios';
import { toast } from 'react-toastify';

import EditProfile from './EditProfile';
import ProfileInfo from './ProfileInfo';

export default function ProfileTabs() {
  const [userData, setUserData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    location: '',
    userId: '',
    bio: '',
    profileImg: '',
  });

  useEffect(() => {
    axios.get('/api/auth/user_data').then((user) => {
      API.getProfile(user.data.id).then((profile) => {
        setUserData({
          firstName: user.data.firstName,
          lastName: user.data.lastName,
          email: user.data.email,
          location: profile.data.location,
          bio: profile.data.bio,
          profileImg: profile.data.profileImg,
          userId: user.data.id,
        });
      });
    });
  }, []);

  const imageOnChange = (e) => {
    console.log(e.target.files[0]);
    const formData = new FormData();
    formData.append('image', e.target.files[0]);

    axios
      .post(`/api/upload/${userData.userId}`, formData)
      .then((image) => {
        console.log(image.data);
        setUserData({ ...userData, profileImg: image.data });
        toast.success('Image uploaded successfully');
      })
      .catch((err) => {
        // if error is because file was not an image
        if (err.response.data.message === 'Invalid image file') {
          toast.error(err.response.data.message);
        } else toast.error('Error uploading image');
      });
  };

  const handleOnChange = (e) => {
    let value = e.target.value;
    const name = e.target.name;
    setUserData({ ...userData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // ensure all necessary fields are filled out
    if (
      userData.firstName === '' ||
      userData.lastName === '' ||
      userData.email === ''
    ) {
      toast.error('Please fill out all of the fields and try again', {
        autoClose: 5000,
      });
      return;
    }

    API.updateProfile(userData.userId, userData)
      .then((response) => {
        console.log(response);
        toast.success('Profile updated', {
          autoClose: 2000,
        });
      })
      .catch((err) => {
        console.log(err.response);
        if (err.response.data === 'enter valid email') {
          toast.error('Please enter a valid email');
        } else {
          toast.error('An error occurred');
        }
      });
  };

  return (
    <Tab.Container id='profile-tabs' defaultActiveKey='yourprofile'>
      <Row className='gy-5'>
        <Col md={4}>
          <img
            className='avatar mb-4'
            alt='Your profile'
            src={userData.profileImg || undefined}
          />
          <Form.Group controlId='profileImageUpload'>
            <Form.Label>Update Image</Form.Label>
            <Form.Control type='file' accept='image/*' onChange={imageOnChange} />
          </Form.Group>
        </Col>
        <Col md={{ span: 7, offset: 1 }}>
          <Nav variant='pills' className='profile-tabs'>
            <Nav.Item>
              <Nav.Link as='button' type='button' eventKey='yourprofile'>
                Your Profile
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as='button' type='button' eventKey='editprofile'>
                Edit Profile
              </Nav.Link>
            </Nav.Item>
          </Nav>
          <Tab.Content>
            <Tab.Pane eventKey='yourprofile'>
              <ProfileInfo
                firstName={userData.firstName}
                lastName={userData.lastName}
                email={userData.email}
                bio={userData.bio}
                location={userData.location}
              />
            </Tab.Pane>
            <Tab.Pane eventKey='editprofile'>
              <EditProfile
                firstName={userData.firstName}
                lastName={userData.lastName}
                email={userData.email}
                bio={userData.bio}
                location={userData.location}
                handleOnChange={handleOnChange}
                handleSubmit={handleSubmit}
              />
            </Tab.Pane>
          </Tab.Content>
        </Col>
      </Row>
    </Tab.Container>
  );
}
