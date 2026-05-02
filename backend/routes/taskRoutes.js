const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST
router.post("/", async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.json(task);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

// PUT (toggle)
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = req.body.completed;
  await task.save();
  res.json(task);
});

module.exports = router;