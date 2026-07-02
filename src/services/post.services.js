const Post = require('../models/post.model');
const Comment = require('../models/comment.model'); // Import the Comment model
const getAllPosts = async (req, res) => {
    try {
        // const posts = await Post.find().populate('comments'); // Populate the comments field
        // res.json(posts);
        
        res.status(200).json({
            success: true,
            data: {posts: getAllPosts}
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}