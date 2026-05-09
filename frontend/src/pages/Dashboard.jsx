
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function Dashboard() {
    const [workouts, setWorkouts] = useState([])
    const [newWorkoutName, setNewWorkoutName] = useState('')
    const [newWorkoutDate, setNewWorkoutDate] = useState(new Date().toISOString().split('T')[0])
    const navigate = useNavigate()
    useEffect(() => {
        const fetchWorkouts = async () => {
            const token = localStorage.getItem('token')
            const response = await axios.get('http://localhost:5000/api/workouts', {
                headers: { Authorization: `Bearer ${token}` }
            })
            console.log(response.data)
            setWorkouts(response.data)
        }
        fetchWorkouts()
    }, [])

    const logout = () => {
        localStorage.removeItem('token')
        navigate('/login')
    }

    const createWorkout = async () => {
        try {
            const token = localStorage.getItem('token')
        const response = await axios.post('http://localhost:5000/api/workouts',
            { name: newWorkoutName, date: newWorkoutDate},
            { headers: { Authorization: `Bearer ${token}` }}
        )
        setWorkouts([...workouts, response.data])

        } catch (err) { 
            console.error(err)
        }
        
        
    }

    const deleteWorkout = async (e, workoutId) => {
        e.stopPropagation()
        try {
            const token = localStorage.getItem('token')
            await axios.delete(`http://localhost:5000/api/workouts/${workoutId}`, { headers: { Authorization: `Bearer ${token}` }
            })
            setWorkouts(workouts.filter(w => w.id !== workoutId))
        } catch (err) {
            console.error(err)
        }
    }

    return (
        <div className="dashboard"> 
            <div className="dashboard-header">
                <h1>Dashboard</h1>
                <button onClick={logout}>Logout</button>
            </div>
            <form className="workout-form" onSubmit ={(e) => { e.preventDefault();createWorkout();}}>
                <div className="form-group">
                    <label>Workout Name:</label>
                    <input
                        type="text"
                        value={newWorkoutName}
                        onChange={(e) => setNewWorkoutName(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Date:</label>
                    <input
                        type="date"
                        value={newWorkoutDate}
                        onChange={(e) => setNewWorkoutDate(e.target.value)}
                    />
                </div>
                <button type="submit">Create Workout</button>
                
            </form>
            
            <ul className="workout-list">
                {workouts.map((workout) => (
                    <li key={workout.id} onClick={() => navigate(`/workout/${workout.id}`)}>
                        {workout.name} - {new Date(workout.date).toLocaleDateString()}
                        <button onClick={(e) => deleteWorkout(e, workout.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    )

        
        
}

export default Dashboard;