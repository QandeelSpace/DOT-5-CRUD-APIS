const express = require("express");
const { getAllPosts, createPost } = require("../controllers/posts.controller");

const postRouter = express.Router();

postRouter.get("/" , getAllPosts);
postRouter.post("/:userId" , createPost);


module.exports = postRouter