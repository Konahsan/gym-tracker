const express = require('express');
const cors = require('cors');

process.on('uncaughtException', (err) => console.error('Error:', err));
process.on('unhandledRejection', (err) => console.error('Rejection:', err));

const app = express();


app.use(express.json());

app.use(cors());

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const workoutRoutes = require('./routes/workouts');
app.use('/api/workouts', workoutRoutes);

const exerciseRoutes = require('./routes/exercises');
app.use('/api/exercises', exerciseRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'Hello from the backend!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => { console.log(`Server is running on port ${PORT}`); });