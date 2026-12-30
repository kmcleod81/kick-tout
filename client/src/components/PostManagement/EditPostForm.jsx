import React from 'react';
import { Button, Form } from 'react-bootstrap';

export default function EditPostForm(props) {
  return (
    <Form className='narrow'>
      <Form.Group className='mb-3' controlId='formGridPostType'>
        <Form.Label>Post Type</Form.Label>
        <Form.Select
          name='type'
          value={props.type}
          onChange={props.handleEditOnChange}
        >
          <option>Sell</option>
          <option>Trade</option>
          <option>Trade or Sell</option>

        </Form.Select>
      </Form.Group>
      <Form.Group className='mb-3' controlId='postImageUpload'>
        <Form.Label>Add Image</Form.Label>
        <Form.Control
          type='file'
          accept='image/*'
          onChange={props.handleImageOnChange}
        />
      </Form.Group>
      <Form.Group className='mb-3' controlId='formGridName'>
        <Form.Label>Item Name</Form.Label>
        <Form.Control
          name='name'
          value={props.name}
          placeholder='Enter Item Name'
          onChange={props.handleEditOnChange}
        />
      </Form.Group>
      <Form.Group className='mb-3' controlId='formGridSize'>
        <Form.Label>Size</Form.Label>
        <Form.Select
          name='size'
          value={props.size}
          onChange={props.handleEditOnChange}
        >
          <option>4</option>
          <option>4 1/2</option>
          <option>5</option>
          <option>5 1/2</option>
          <option>6</option>
          <option>6 1/2</option>
          <option>7</option>
          <option>7 1/2</option>
          <option>8</option>
          <option>8 1/2</option>
          <option>9</option>
          <option>9 1/2</option>
          <option>10</option>
          <option>10 1/2</option>
          <option>11</option>
          <option>11 1/2</option>
          <option>12</option>
          <option>12 1/2</option>
          <option>13</option>
          <option>13 1/2</option>
          <option>14</option>
          <option>14 1/2</option>
          <option>15</option>
          <option>15 1/2</option>
          <option>16</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className='mb-3' controlId='formGridBrand'>
        <Form.Label>Brand</Form.Label>
        <Form.Control
          name='brand'
          value={props.brand}
          placeholder='Enter Item Brand'
          onChange={props.handleEditOnChange}
        />
      </Form.Group>
      <Form.Group className='mb-3' controlId='formGridShoeCondition'>
        <Form.Label>Item Condition</Form.Label>
        <Form.Select
          name='shoeCondition'
          value={props.shoeCondition}
          onChange={props.handleEditOnChange}
        >
          <option>Very Poor</option>
          <option>Poor</option>
          <option>Fair</option>
          <option>Good</option>
          <option>Very Good</option>
          <option>Excellent</option>
        </Form.Select>
      </Form.Group>
      <Form.Group className='mb-3'>
        <Form.Label>Value $</Form.Label>
        <Form.Control
          name='value'
          value={props.value}
          placeholder='Enter Item Value'
          onChange={props.handleEditOnChange}
        />
        <Form.Text>Please enter numbers only</Form.Text>
      </Form.Group>
      <Button className="me-2" type='submit' variant='dark' onClick={props.handleEditSubmit}>
        Submit edits
      </Button>
      <Button variant='outline-dark' onClick={props.handleCancel}>
        Cancel changes
      </Button>
    </Form>
  );
}
