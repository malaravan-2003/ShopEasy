import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const Login = ({ opensignUp }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    const navigate = useNavigate()
    e.preventDefault();

    const storedEmail = localStorage.getItem("useremail");
    const storedPassword = localStorage.getItem("userpassword");

    if (email === storedEmail && password === storedPassword) {
      alert('Login successful');
      setError('');
      navigate('/')
    } else {
      setError("Invalid username or Password")
    }


  }
  return (
    <div>
      <h2 className='text-2xl font-bold mb-4'>Login</h2>
      <form onSubmit={handleLogin}>

        <div className='mb-4'>
          <label className='block text-gray-700'>Email</label>
          <input type="email"
            onChange={(e) => { setEmail(e.target.value) }}
            className='w-full px-3 py-2 border rounded'
            placeholder='Enter Email' />
        </div>

        <div className='mb-4'>
          <label className='block text-gray-700'>Password</label>
          <input type="password"
            onChange={(e) => { setPassword(e.target.value) }}
            className='w-full px-3 py-2 border rounded'
            placeholder='Enter Password' />
        </div>

        <div className='mb-4 flex items-center justify-between'>
          <label className='inline-flex items-center'>
            <input type="checkbox" className='form-checkbox' />
            <span className='ml-2 text-gray-700'>Remember Me</span>
          </label>
          <a href="" className='text-red-800'>Forgot Password ?</a>
        </div>

        <div className='mb-4'>
          <button type='submit' className='w-full bg-red-600 text-white py-2'>Login</button>
        </div>
        {error && <p className='text-red-500'>{error}</p>}
      </form>
      <div className='text-center space-x-3'>
        <span className='text-gray-700'>Don't Have an Account ?</span>
        <button className='text-red-800' onClick={opensignUp}>Sign Up</button>
      </div>
    </div>
  )
}

export default Login
