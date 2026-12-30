import React from 'react';
import Page from '../components/Layout/Page';
import CreatePostForm from '../components/PostManagement/CreatePostForm';

export default function CreatePost() {
  return (
    <Page>
      <div className='narrow'>
        <h1 className='page-title mb-4'>Create a New Post</h1>
        <CreatePostForm />
      </div>
    </Page>
  );
}
