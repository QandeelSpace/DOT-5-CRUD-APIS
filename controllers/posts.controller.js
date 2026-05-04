const Post = require("../models/Post");
const User = require("../models/User");

const getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate("postBy")

        res.status(200).json({
            message: "Posts was fetching",
            data: posts
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}

const createPost = async (req, res) => {
    console.log("checking api function");

    try {
        const { userId } = req.params;

        const { title, description } = req.body;

        console.log("user id", userId);
        console.log("data post", title, description);



        if (!userId) {
            return res.status(400).json({
                message: " User Id is required"
            })
        }

        if (!title || !description) {
            return res.status(400).json({
                message: "Missing data"
            })
        }

        const userExsit = await User.findById(userId);

        console.log("finding exist user" , userExsit);
        

        if (!userExsit) {
            return res.status(404).json({
                message: "user was not found"
            })
        }

        const user = await Post.create({
            title,
            description,
            postBy: userId
        })

        res.status(201).json({
            message: "New post was creation",
            data: user
        })

    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}

module.exports = {
    createPost,
    getAllPosts,
}