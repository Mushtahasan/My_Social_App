import React, { useEffect, useState } from 'react'
import PostCard from '../components/PostCard'
import axios from 'axios'
import Header from '../components/NavBar';
import NavBar from '../components/NavBar';

function Post({user, token, onLogout}) {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const currentToken = localStorage.getItem('token');

                const response = await axios.get("https://my-social-app-backend-p30s.onrender.com/api/posts", {
                    headers: {
                        'Authorization': `Bearer ${currentToken}` // Send token so req.user.id works
                    }
                });

                console.log("Full response:", response.data);

                const postData = response.data.postdata || [];
                setPosts(postData);

            } catch (error) {
                console.error("Error fetching posts:", error);
            } 
        };

        fetchPosts();
    }, []);

    const handleDelete = (deleteId) => {
        setPosts(posts.filter(post => post._id !== deleteId));
    }



    return (
        <>
        <NavBar onLogout={onLogout}/>
        
        <div className='card-container'>
            {
                posts.map((post) => (
                    <PostCard
                        key={post._id}
                        postId={post._id}
                        image={post.fileurl} 
                        description={post.caption}
                        onDelete={ handleDelete}
                    />
                ))
            }
        </div>

        </>
    )
}

export default Post
