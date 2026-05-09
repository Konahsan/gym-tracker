const express = require('express');
const router = express.Router();
const db = require('../db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    try {
        const result = await db.query(`SELECT * FROM workouts WHERE user_id = $1 ORDER BY created_at DESC`, [req.user.userId]);
        res.json(result.rows);
    } catch (err) {
        console.error('Error fetching workouts:', err);
        res.status(500).json({ message: 'error fetching workouts'});
    };
});
const date = req.body.date || new Date().toISOString().split('T')[0];
router.get('/:id', auth, async (req, res) => {
    try {
        const workout = await db.query(`SELECT * FROM workouts WHERE id = $1 AND user_id = $2`, [req.params.id, req.user.userId]

        )
        if (!workout.rows[0]) return res.status(404).json({ message: 'Workout not found' })

            const exercises = await db.query(`SELECT we.* FROM workout_exercises we WHERE we.workout_id = $1`, [req.params.id]

            )

            const sets = await db.query(`SELECT s.* FROM sets s JOIN workout_exercises we ON we.id = s.workout_exercise_id WHERE we.workout_id = $1`, [req.params.id]

            )
            res.json({...workout.rows[0], exercises: exercises.rows, sets: sets.rows })

    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Error fetching workout details' })
    }
})

router.post('/', auth, async (req, res) => {
    const { name, date, notes } = req.body;
    try {
        const result = await db.query(`INSERT INTO workouts (user_id, name, date, notes) VALUES ($1, $2, $3, $4) RETURNING id, name, date, notes, created_at`, [req.user.userId, name, date, notes]);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error('Error creating workout:', err);
        res.status(500).json({ message: 'Error creating workout' });
    }
})

router.delete('/:id', auth, async (req, res) => {
    const workoutId = req.params.id;
    try {
        const result = await db.query(`DELETE FROM workouts WHERE id = $1 AND user_id = $2 RETURNING id`, [workoutId, req.user.userId]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Workout not found' });
        }
        return res.status(200).json({ message: 'Workout deleted' });
    } catch (err) {
        console.error('Error deleting workout:', err);
        res.status(500).json({ message: 'Error deleting workout' });
    }
})
module.exports = router;