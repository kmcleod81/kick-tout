import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Page from '../components/Layout/Page';
import ShoeCard from '../components/ShoeCard/ShoeCard';
import EditPostForm from '../components/PostManagement/EditPostForm';
import axios from 'axios';
import API from '../utils/API';

export default function MyPosts() {
  const [postsArray, setPostsArray] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [userId, setUserId] = useState('');
  const [image, setImage] = useState(null);
  const [editingPost, setEditingPost] = useState(false);
  const [postId, setPostId] = useState('');
  const [editingForm, setEditingForm] = useState({
    type: 'Buy',
    name: '',
    size: '4',
    brand: '',
    shoeCondition: 'Very poor',
    value: '',
  });

  useEffect(() => {
    axios.get('/api/auth/user_data').then((response) => {
      setUserId(response.data.id);
      API.getPostsByUser(response.data.id).then((postData) => {
        setPostsArray(postData.data);
        setLoaded(true);
      });
    });
  }, []);

  const handleEdit = (e) => {
    // get post id from selected post
    const currentPostId = e.target.dataset.postid;
    setPostId(currentPostId);
    // grab that post's full data
    API.getPostsByPostId(currentPostId)
      .then((post) => {

        // set that to the editing state to be passed to the form that generates
        setEditingForm({
          ...editingForm,
          type: post.data.type,
          name: post.data.name,
          size: post.data.size,
          brand: post.data.brand,
          shoeCondition: post.data.shoeCondition,
          value: post.data.value,
        });

        // set editing to true to display the form
        setEditingPost(true);
      })
      .catch((err) => {
        console.log(err.response);
      });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const parsedValue = parseInt(editingForm.value);
    // check if name and brand are filled out
    if (editingForm.name === '' || editingForm.brand === '') {
      toast.error('Please fill out all of the fields and try again', {
        autoClose: 5000,
      });
      return;
    }
    // check if value is a number
    if (isNaN(parsedValue) === true) {
      toast.error('Please enter a number for the value', {
        autoClose: 5000,
      });
      return;
    }

    const formData = new FormData();
    formData.append('image', image);
    formData.append('type', editingForm.type);
    formData.append('name', editingForm.name);
    formData.append('size', editingForm.size);
    formData.append('brand', editingForm.brand);
    formData.append('shoeCondition', editingForm.shoeCondition);
    formData.append('value', editingForm.value);
    // submit new data to the db to update the post
    API.updatePost(postId, userId, formData)
      .then((posts) => {
        // update the displayed posts
        setPostsArray(posts.data);
        // display all posts by setting editing to false
        setEditingPost(false);
        toast.success('Post updated successfully');
      })
      .catch((err) => {
        // checks if the error response is because of incorrect file uploaded
        if (err.response.data.message === 'Invalid image file') {
          toast.error(err.response.data.message);
        } else toast.error('Error updating post');
      });
  };

  const handleCancel = (e) => {
    e.preventDefault();
    setEditingPost(false);
  };

  const handleEditOnChange = (e) => {
    let value = e.target.value;
    const name = e.target.name;
    setEditingForm({ ...editingForm, [name]: value });
  };

  const handleImageOnChange = (e) => {
    let image = e.target.files[0];
    setImage(image);
  };

  const handleDelete = (e) => {
    const postId = e.target.dataset.postid;
    API.deletePost(postId, userId)
      .then((posts) => {
        setPostsArray(posts.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <Page>
      {editingPost ? (
        <>
          <div className='narrow'>
            <h1 className='page-title mb-4'>Edit Post</h1>
          </div>
          <EditPostForm
            type={editingForm.type}
            name={editingForm.name}
            size={editingForm.size}
            brand={editingForm.brand}
            shoeCondition={editingForm.shoeCondition}
            value={editingForm.value}
            handleEditOnChange={handleEditOnChange}
            handleImageOnChange={handleImageOnChange}
            handleEditSubmit={handleEditSubmit}
            handleCancel={handleCancel}
          />
        </>
      ) : (
        <>
          <div className='page-head'>
            <h1 className='page-title'>My Posts</h1>
          </div>
          {loaded && postsArray.length === 0 && (
            <p className='empty'>
              You haven't posted any shoes yet.{' '}
              <Link to='/create-post'>Add your first post</Link>
            </p>
          )}
          <div className='shoe-grid'>
            {postsArray.map((post) => (
              <ShoeCard key={post.id} post={post}>
                <Button
                  size='sm'
                  variant='outline-dark'
                  data-postid={post.id}
                  onClick={handleEdit}
                >
                  Edit
                </Button>
                <Button
                  size='sm'
                  variant='outline-danger'
                  data-postid={post.id}
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </ShoeCard>
            ))}
          </div>
        </>
      )}
    </Page>
  );
}
