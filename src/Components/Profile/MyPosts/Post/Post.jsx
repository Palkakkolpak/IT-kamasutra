import React from 'react';
import p from './Post.module.css';

const Post = (props) => {
      return (
            <div className={p.post}>
                  <div className={p.item}>
                        <img src='https://i.pinimg.com/originals/68/28/af/6828afaf84a0959744e068c0f7f379ad.jpg?nii=t'></img>
                        {props.message}
                        <div>
                              Like {props.LikesCount}
                        </div>
                  </div>
            </div>)
};

export default Post;