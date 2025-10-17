import React from 'react';
import p from './Profile.module.css'
import MyPosts from './MyPosts/MyPosts';

const Profile = () => {
      return (
            <div>
                  <div>
                        <img src="https://avatars.mds.yandex.net/i?id=ba070173c2ba8c3f580dfbdb8fe16eac6fea96e2-5287637-images-thumbs&n=13" />
                  </div>
                  <div>
                        ava + discripptions
                  </div>
                  <MyPosts />
            </div>
      )
};

export default Profile;