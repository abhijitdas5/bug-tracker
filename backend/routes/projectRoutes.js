const router = require("express").Router();
const Project = require("../models/Project");

// Create Project
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json(project);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get All Projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;