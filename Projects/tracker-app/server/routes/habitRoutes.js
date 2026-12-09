const express = require('express');
const { getHabits, createHabit, toggleCheckin, deleteHabit } = require('../controllers/habitController');

const router = express.Router();

router.get('/', getHabits);
router.post('/', createHabit);
router.delete('/:id', deleteHabit);
router.patch('/:id/:date', toggleCheckin);

module.exports = router;
