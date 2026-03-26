const express = require("express");
const router = express.Router();

const {addNewPostrealEstate, getallPosts, readmorePostById, updatePostsById, deletePostById} = require('../Controller/Controller');


// CREATE BLOG
router.post("/posts", addNewPostrealEstate);
router.get("/posts", getallPosts);
router.get("/posts/:id", readmorePostById);
router.put("/posts/:id", updatePostsById);
router.delete("/posts/:id", deletePostById);





module.exports = router;