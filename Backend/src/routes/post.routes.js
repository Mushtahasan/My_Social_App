const express = require('express');

const { createPost, getAllPost,deletePost } = require('../controllers/post.controller'); 
const multer = require('multer');
const verifyToken = require('../middleware/auth.middleware');


const upload = multer({ storage: multer.memoryStorage() });

const router = express.Router();


router.post('/create-post', verifyToken, upload.single('image'), createPost);

router.get('/posts',verifyToken, getAllPost);
router.delete('/delete-post/:postId', verifyToken, deletePost);


module.exports = router;