import React from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CreatePost() {
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const token = localStorage.getItem('token');

        try {
            const response = await axios.post("https://my-social-app-backend-p30s.onrender.com/api/create-post", formData, {
              headers: {
                'Content-Type': 'multipart/form-data',
                'Authorization': `Bearer ${token}` // Include the token in the Authorization header
                }
            });

            console.log("Success:", response.data);
            e.target.reset();
            navigate("/");
        } catch (error) {
            // This will now show you exactly what went wrong in your browser console/alert
            console.error("Error creating post:", error.response?.data || error.message);
            alert(error.response?.data?.error || "Something went wrong!");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="file" name="image" />
            <input type="text" name="description" />
            <button type="submit">Submit</button>
        </form>
    );
}

export default CreatePost;
