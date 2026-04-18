const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  status: {
    type: String,
    enum: ["todo", "progress", "done"],
    default: "todo"
  },
  projectId: String
}, { timestamps: true });

module.exports = mongoose.model("Ticket", ticketSchema);