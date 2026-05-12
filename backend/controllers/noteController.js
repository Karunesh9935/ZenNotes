const Note = require("../models/Note");

// In-memory fallback for when MongoDB is not connected
let memoryNotes = [
  {
    _id: "mock-1",
    title: "Welcome to ZenNotes",
    content: "This is a mock note because your database is not connected. Whitelist your IP in MongoDB Atlas to use persistent storage!",
    category: "Ideas",
    createdAt: new Date()
  },
  {
    _id: "mock-2",
    title: "Work Task",
    content: "Review the new dashboard design.",
    category: "Work",
    createdAt: new Date()
  }
];

// Helper to check if DB is connected
const isDbConnected = () => require('mongoose').connection.readyState === 1;

// GET /api/notes
const getNotes = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const notes = await Note.find().sort({ createdAt: -1 });
      return res.json(notes);
    }
    // Fallback
    res.json(memoryNotes.sort((a, b) => b.createdAt - a.createdAt));
  } catch (err) {
    next(err);
  }
};

// GET /api/notes/:id
const getNoteById = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const note = await Note.findById(req.params.id);
      if (!note) return res.status(404).json({ message: "Note not found" });
      return res.json(note);
    }
    const note = memoryNotes.find(n => n._id === req.params.id);
    if (!note) return res.status(404).json({ message: "Note not found" });
    res.json(note);
  } catch (err) {
    next(err);
  }
};

// POST /api/notes
const createNote = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const note = await Note.create(req.body);
      return res.status(201).json(note);
    }
    const newNote = {
      _id: Date.now().toString(),
      ...req.body,
      createdAt: new Date()
    };
    memoryNotes.push(newNote);
    res.status(201).json(newNote);
  } catch (err) {
    next(err);
  }
};

// PUT /api/notes/:id
const updateNote = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!note) return res.status(404).json({ message: "Note not found" });
      return res.json(note);
    }
    const index = memoryNotes.findIndex(n => n._id === req.params.id);
    if (index === -1) return res.status(404).json({ message: "Note not found" });
    memoryNotes[index] = { ...memoryNotes[index], ...req.body };
    res.json(memoryNotes[index]);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/notes/:id
const deleteNote = async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const note = await Note.findByIdAndDelete(req.params.id);
      if (!note) return res.status(404).json({ message: "Note not found" });
      return res.json({ message: "Note deleted" });
    }
    memoryNotes = memoryNotes.filter(n => n._id !== req.params.id);
    res.json({ message: "Note deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getNotes, getNoteById, createNote, updateNote, deleteNote };
