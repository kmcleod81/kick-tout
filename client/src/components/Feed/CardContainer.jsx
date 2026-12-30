import React, { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Form, Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart } from '@fortawesome/free-solid-svg-icons';
import ShoeCard from '../ShoeCard/ShoeCard';
import API from '../../utils/API';
import { AuthContext } from '../../AuthContext';
import { toast } from 'react-toastify';
import axios from 'axios';

export default function CardContainer(props) {
  const { isAuth } = useContext(AuthContext);
  // set up state for post data to be inserted into from backend
  const [postState, setPostState] = useState({
    // set state as an empty array. this way we can map over the returned data to generate shoe cards
    postsArray: [],
  });
  const [userId, setUserId] = useState('');

  // set up state to handle user's search terms
  const [search, setSearch] = useState('');

  // useEffect hook used to gather post data when the container component first mounts to the page
  useEffect(() => {
    API.getAllPosts().then((posts) => {
      // set the state's postsArray to the results of the api call
      // console.log(posts.data);
      setPostState({ postsArray: posts.data });
    });
    // get current user's id
    axios.get('/api/auth/user_data').then((response) => {
      // console.log(response.data.id);
      setUserId(response.data.id);
    });
  }, []);

  const handleSearchInputChange = (e) => {
    let value = e.target.value;
    setSearch(value);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    API.getPostsByQuery(search)
      .then((posts) => {
        if (posts.data.length === 0) {
          toast.error('No results found');
        } else {
          setPostState({ postsArray: posts.data });
        }
      })
      .catch(() => {
        toast.error('Error while searching');
      });
  };

  const handleClearSearch = (e) => {
    e.preventDefault();
    API.getAllPosts().then((posts) => {
      setSearch('');
      setPostState({ postsArray: posts.data });
    });
  };

  const handleFavorite = (e) => {
    if (!isAuth) {
      toast.info('Log in or sign up to save favorites');
      return;
    }
    const postId = e.currentTarget.dataset.postid;
    // console.log(
    //   'User ID: ' + this.currentUserId + 'Post ID: ' + this.props.postId
    // );
    API.addFavorite(postId, userId)
      .then((response) => {
        toast.success('Saved!', {
          autoClose: 1000,
        });
        setTimeout(() => {}, 1000);
      })
      .catch((err) => {
        toast.error('An error occurred');
      });
  };

  return (
    <>
      <div className='page-head'>
        <div>
          <h1 className='page-title'>Shoes to buy and trade</h1>
          {!isAuth && (
            <p className='page-note'>
              <Link to='/'>Log in</Link> or <Link to='/signup'>sign up</Link> to
              save favorites, contact sellers and post your own.
            </p>
          )}
        </div>
        <Form className='search' role='search' onSubmit={handleSearch}>
          <Form.Control
            name='search'
            value={search}
            type='text'
            aria-label='Search by name or brand'
            placeholder='Search by name or brand'
            onChange={handleSearchInputChange}
          />
          <Button type='submit' variant='dark'>
            Search
          </Button>
          <Button variant='outline-dark' onClick={handleClearSearch}>
            Clear
          </Button>
        </Form>
      </div>
      <div className='shoe-grid'>
        {postState.postsArray.map((post) => (
          <ShoeCard
            key={post.id}
            post={post}
            photoAction={
              <button
                type='button'
                className='favorite'
                aria-label={`Save ${post.name} to favorites`}
                data-postid={post.id}
                onClick={handleFavorite}
              >
                <FontAwesomeIcon icon={faHeart} />
              </button>
            }
          >
            <button
              type='button'
              className='text-button'
              data-userid={post.UserId}
              onClick={props.getSellerId}
            >
              View seller
            </button>
          </ShoeCard>
        ))}
      </div>
    </>
  );
}
