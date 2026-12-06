import React from 'react'
import { MdDelete } from "react-icons/md";

function PostCard({image,description,postId,onDelete}) {
 const handleDelete = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`https://my-social-app-backend-p30s.onrender.com/api/delete-post/${postId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        }
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Post deleted successfully");
        if (onDelete) onDelete(postId); 
      } else {
        alert(data.error || "Failed to delete post");
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };
  return (
     <div className="post-card">
            <div className="post-image-wrapper">
              <img src={image} />
            </div>
            <div className="post-content">
              <p>{description}</p>
              <MdDelete onClick={handleDelete} className="delete-icon" />

            </div>
        </div>
  )
}

export default PostCard
