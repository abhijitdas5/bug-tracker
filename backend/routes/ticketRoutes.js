const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// CREATE
router.post("/", async (req, res) => {
  const ticket = await Ticket.create(req.body);
  res.json(ticket);
});

// GET
router.get("/", async (req, res) => {
  const tickets = await Ticket.find();
  res.json(tickets);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const ticket = await Ticket.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(ticket);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Ticket.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;