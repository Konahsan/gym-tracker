const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');


router.get('/', auth, async (req, res) => {
    try {
        const result = await db.query(`SELECT * FROM exercises ORDER BY muscle_group`);
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching exercises:', err);
        res.status(500).json({ message: 'error fetching exercises'});
    }
})

router.post('/workout/:workoutId', auth, async (req, res) => {
    const { exercise_id, order_index } = req.body;
    const workoutId = req.params.workoutId;
    try {
        const result = await db.query(`INSERT INTO workout_exercises (workout_id, exercise_id, order_index) VALUES ($1, $2, $3) RETURNING *`, [workoutId, exercise_id, order_index]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding exercise to workout:', err);
        res.status(500).json({ message: 'Error adding exercise to workout' });
    }
});


router.post('/sets', auth, async (req, res) => {
    const { workout_exercise_id, set_number, reps, weight } = req.body;
    try {
        const result = await db.query(`INSERT INTO sets (workout_exercise_id, set_number, reps, weight) VALUES ($1, $2, $3, $4) RETURNING id`, [workout_exercise_id, set_number, reps, weight]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error adding set:', err);
        res.status(500).json({ message: 'Error adding set' });
    }
});

router.put('/sets/:id', auth, async (req, res) => {
    const { reps, weight } = req.body;
    const setId = req.params.id;
    try {
        const result = await db.query(`UPDATE sets SET reps = $1, weight = $2 WHERE id = $3 RETURNING *`, [reps, weight, setId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Set not found' });
        }
        res.status(200).json(result.rows[0]);
    } catch (err) {
        console.error('Error updating set:', err);
        res.status(500).json({ message: 'Error updating set' });
    }
});

router.delete('/sets/:id', auth, async (req, res) => {
    const setId = req.params.id;
    try {
        const result = await db.query(`DELETE FROM sets WHERE id = $1 RETURNING id`, [setId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Set not found' });
        }
        return res.status(200).json({ message: 'Set deleted' });
    } catch (err) {
        console.error('Error deleting set:', err);
        res.status(500).json({ message: 'Error deleting set' });
    }
});
    

module.exports = router;