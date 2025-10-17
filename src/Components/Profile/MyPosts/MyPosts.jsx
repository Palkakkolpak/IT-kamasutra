import React from 'react';
import m from './MyPosts.module.css';
import Post from './Post/Post';


const MyPosts = () => {
      return (
            <div>
                  My posts
                  <div>
                        <textarea />
                        <button>Add post</button>
                  </div>
                  <div>
                        <Post message='Hi, how are you?' LikesCount='4' />
                  </div>
                  <div>
                        <Post message='It is my first post.' LikesCount='12' />
                  </div>
                  <Post />
                  <Post />
            </div>)
};

export default MyPosts;