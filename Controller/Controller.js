const realEstate = require('../models/models');
const addNewPostrealEstate = async (req, res) => {
    try {
        const { title, date, imageUrl, address, description, room} = req.body
        const realestate = new realEstate({ title, date, imageUrl, address, description, room})
        await realestate.save()
        return res.status(201).json(realestate)
    } catch (error) {
        return res.status(500).json({ message: error.message })
    }

}


// READ - Get all posts from the database
const getallPosts = async (req, res) => {
  try {
    const realestate = await realEstate.find(); // Get all posts
    res.status(200).json(realestate); // Send back the posts
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get a post by ID
const readmorePostById = async (req, res) => {
  try {
    const realestate = await realEstate.findById(req.params.id); // Find post by MongoDB ID
    res.status(200).json(realestate);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// UPDATE - Update a user by ID
const updatePostsById = async (req, res) => {
  try {
    const realestate = await realEstate.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(realestate); // Return updated user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE - Delete user by ID
const deletePostById = async (req, res) => {
  try {
    const realestate = await realEstate.findByIdAndDelete(req.params.id); // Delete user by ID
    res.status(200).json(realestate); // Return deleted user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = {addNewPostrealEstate, getallPosts, readmorePostById, updatePostsById, deletePostById};