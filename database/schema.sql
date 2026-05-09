-- Gym Tracker Database Schema

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE exercises (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) UNIQUE NOT NULL,
  muscle_group VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE workouts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(100) NOT NULL,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE workout_exercises (
  id SERIAL PRIMARY KEY,
  workout_id INTEGER NOT NULL REFERENCES workouts(id) ON DELETE CASCADE,
  exercise_id INTEGER NOT NULL REFERENCES exercises(id),
  order_index INTEGER DEFAULT 1
);

CREATE TABLE sets (
  id SERIAL PRIMARY KEY,
  workout_exercise_id INTEGER NOT NULL REFERENCES workout_exercises(id) ON DELETE CASCADE,
  set_number INTEGER NOT NULL,
  reps INTEGER,
  weight DECIMAL(6,2),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed some common exercises
INSERT INTO exercises (name, muscle_group) VALUES
  ('Bench Press', 'Chest'),
  ('Squat', 'Legs'),
  ('Deadlift', 'Back'),
  ('Overhead Press', 'Shoulders'),
  ('Pull Up', 'Back'),
  ('Barbell Row', 'Back'),
  ('Bicep Curl', 'Arms'),
  ('Tricep Dip', 'Arms'),
  ('Leg Press', 'Legs'),
  ('Lat Pulldown', 'Back'),
  ('Incline Bench Press', 'Chest'),
  ('Romanian Deadlift', 'Legs'),
  ('Dumbbell Shoulder Press', 'Shoulders'),
  ('Cable Fly', 'Chest'),
  ('Leg Curl', 'Legs');
