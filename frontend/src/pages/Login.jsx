import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import  axios  from 'axios'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError ] = useState('')
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', {email, password})
            localStorage.setItem('token', response.data.token)
            navigate('/dashboard')

        } catch (err) {
            setError(err.response?.data.message || 'Login failed')
        }
        
    }

    return (
        <div className="page-container">
            <div className="card"> 
            <h1>Account Login</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <button type="submit">Login</button>
            </form>
            {error && <p style={{color: 'red'}}>{error}</p>}
        </div>
        </div>
        
    )
}

export default Login;