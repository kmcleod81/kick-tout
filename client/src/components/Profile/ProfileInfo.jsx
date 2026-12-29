import React, { Component } from 'react';
import { Form, Col, Row } from 'react-bootstrap';

export class ProfileInfo extends Component {
  render() {
    return (
      <div>
        <Form className='form mt-4'>
          <Row className='gx-2'>
            <Form.Group className='mb-3' as={Col} controlId='formGridEmail'>
              <Form.Label>First Name: {this.props.firstName}</Form.Label>
            </Form.Group>

            <Form.Group className='mb-3' as={Col} controlId='formGridPassword'>
              <Form.Label>Last Name: {this.props.lastName}</Form.Label>
            </Form.Group>
          </Row>

          <Form.Group className='mb-3' controlId='formGridEmailAddress'>
            <Form.Label>Email: {this.props.email}</Form.Label>
          </Form.Group>

          <Form.Group className='mb-3' controlId='formGridAddress1'>
            <Form.Label>Location: {this.props.location}</Form.Label>
          </Form.Group>

          <Form.Group className='mb-3' controlId='exampleForm.ControlTextarea1'>
            <Form.Label>About Me: {this.props.bio}</Form.Label>
          </Form.Group>
        </Form>
      </div>
    );
  }
}

export default ProfileInfo;
