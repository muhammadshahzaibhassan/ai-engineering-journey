const Habit = require('../models/habit');

const dateKey = (d) => d.toISOString().slice(0, 10);

// Get all habits, each with its check-in map ({ "2026-01-01": { done: true } })
const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find().lean();
    res.json(habits.map((h) => ({
      id: h._id.toString(),
      name: h.name,
      checkins: h.checkins || {}
    })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a habit
const createHabit = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name || !String(name).trim()) {
      return res.status(400).json({ error: 'Habit name is required' });
    }
    const habit = await Habit.create({ name: String(name).trim() });
    res.status(201).json({ id: habit._id.toString(), name: habit.name, checkins: {} });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Toggle done state for a habit on a given date
const toggleCheckin = async (req, res) => {
  try {
    const { id } = req.params;
    const date = dateKey(new Date(req.params.date));
    const habit = await Habit.findById(id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    if (!habit.checkins.has(date)) habit.checkins.set(date, { done: false });
    const checkin = habit.checkins.get(date);
    checkin.done = !checkin.done;
    await habit.save();
    res.json({ id: habit._id.toString(), date, done: checkin.done });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a habit
const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id);
    if (!habit) return res.status(404).json({ error: 'Habit not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getHabits, createHabit, toggleCheckin, deleteHabit };
