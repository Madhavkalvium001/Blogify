const Post=require("../models/post.model,js")
const postServices = require("../services/post.services.js")
const getAllPosts = async (req, res) => {
    try {
        const posts = await postServices.getAllPosts();
        res.status(200).json({
            success: true,
            data: { posts: posts }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
