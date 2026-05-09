import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useParams } from 'react-router-dom'


function WorkoutDetail() {
    const { id } = useParams()
    const [ exercises, setExercises] = useState([])
    const [workoutExercises, setWorkoutExercises] = useState([])
    const [selectedExercise, setSelectedExercise] = useState('')
    const [sets, setSets] = useState({})
    const [loggedSets, setLoggedSets] = useState({})
    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token')
            const headers = { Authorization: `Bearer ${token}`}

            const exercisesRes = await axios.get('http://localhost:5000/api/exercises', { headers })
            console.log(exercisesRes.data)
            setExercises(exercisesRes.data)
        }
        const fetchWorkoutExercises = async () => {
            const token = localStorage.getItem('token')
            const headers = { Authorization: `Bearer ${token}`}
            const response = await axios.get(`http://localhost:5000/api/workouts/${id}`, { headers })
            setWorkoutExercises(response.data.exercises)

            const grouped = {}
            response.data.sets.forEach(set => {
                if (!grouped[set.workout_exercise_id]) grouped[set.workout_exercise_id] = []
                grouped[set.workout_exercise_id].push({ id: set.id,reps: set.reps, weight: set.weight })
            })
            setLoggedSets(grouped)
        }
        fetchData()
        fetchWorkoutExercises()

    }, [])
    const addExercise = async () => {
        try {
            const token = localStorage.getItem('token')
            const headers = { Authorization: `Bearer ${token}`}
            const response = await axios.post(`http://localhost:5000/api/exercises/workout/${id}`, { exercise_id: selectedExercise, order_index: 1}, { headers }

            )
            setWorkoutExercises([...workoutExercises, response.data])


        } catch (err) {
            console.error(err)
        }
    }

 const logSet = async (workoutExerciseId) => {
    try {
        const token = localStorage.getItem('token')
        const headers = { Authorization: `Bearer ${token}` }
        const { reps, weight } = sets[workoutExerciseId] || {}
        const response = await axios.post(
            'http://localhost:5000/api/exercises/sets',
            { workout_exercise_id: workoutExerciseId, set_number: 1, reps, weight },
            { headers }
        )
        console.log(response.data)
        setLoggedSets(prev => ({
            ...prev,
            [workoutExerciseId]: [...(prev[workoutExerciseId] || []), { id: response.data.id, reps, weight }]
        }))
    } catch (err) {
        console.error(err)
    }
}

const deleteSet = async (setId, workoutExerciseId) => {
    try {
        const token = localStorage.getItem('token')
        const headers = { Authorization: `Bearer ${token}` }
        const response = await axios.delete(`http://localhost:5000/api/exercises/sets/${setId}`, { headers })
        setLoggedSets(prev => ({
            ...prev,
            [workoutExerciseId]: prev[workoutExerciseId].filter(s => s.id !== setId)
        }))

    } catch (err) {
        console.error(err)
    }
}
    console.log(workoutExercises)
    const navigate = useNavigate()
    return (
    <div>
        <h1>Workout Detail</h1>
        
        <button onClick={() => navigate('/dashboard')}>Back to Dashboard</button>

        <select value={selectedExercise} onChange={(e) => setSelectedExercise(e.target.value)}>
            <option value="">Select an exercise</option>
            {exercises.map((ex) => (
                <option key={ex.id} value={ex.id}>{ex.name}</option>
            ))}
        </select>
        <button onClick={addExercise}>Add Exercise</button>

        <ul>
            {workoutExercises.map((we) => (
                <li key={we.id}>
                    {exercises.find((ex) => ex.id === Number(we.exercise_id))?.name}
                    <input
                        type="number"
                        placeholder="Reps"
                        value={sets[we.id]?.reps || ''}
                        onChange={(e) => setSets({ ...sets, [we.id]: { ...sets[we.id], reps: e.target.value } })}
                    />
                    <input
                        type="number"
                        placeholder="Weight"
                        value={sets[we.id]?.weight || ''}
                        onChange={(e) => setSets({ ...sets, [we.id]: { ...sets[we.id], weight: e.target.value } })}
                    />
                    <button onClick={() => logSet(we.id)}>Log Set</button>
                    <ul>
                        {(loggedSets[we.id] || []).map((set, index) => (
                            <li key={index}>
                                Set {index + 1}: {set.reps} reps @ {set.weight}kg
                                <button onClick={() => deleteSet(set.id, we.id)}>Delete</button></li>
                        ))}
                    </ul>
                </li>
            ))}
        </ul>
    </div>
)}

    export default WorkoutDetail;