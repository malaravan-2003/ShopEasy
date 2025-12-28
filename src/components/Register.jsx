import React, { useState } from 'react'

const Register = ({openLogin}) => {
 const [name,setName] = useState('');
 const [email,setEmail] = useState('');
 const [password,setPassword] = useState('');


 const handleRegister = (e) => {
    e.preventDefault();
 
    if(!name || !password || !email){
        alert("All fields are required");
        return;
    }

    localStorage.setItem("username",name);
    localStorage.setItem("userpassword",password);
    localStorage.setItem("useremail",email);

    alert('User registered successfully');
    setName("");
    setEmail("");
    setPassword("");
 }
    return (
        <div>
            <h2 className='text-2xl font-bold mb-4'>sign Up</h2>
            <form onSubmit={handleRegister}>
                <div className='mb-4'>
                    <label className='block text-gray-700'>Name</label>
                    <input type="name" 
                    value={name}
                    onChange={(e)=>{setName(e.target.value)}}
                        className='w-full px-3 py-2 border rounded'
                        placeholder='Enter Name' />
                </div>

                <div className='mb-4'>
                    <label className='block text-gray-700'>Email</label>
                    <input type="email" 
                    value={email}
                    onChange={(e)=>{setEmail(e.target.value)}}
                        className='w-full px-3 py-2 border rounded'
                        placeholder='Enter Email' />
                </div>

                <div className='mb-4'>
                    <label className='block text-gray-700'>Password</label>
                    <input type="password" 
                    value={password}
                    onChange={(e)=>{setPassword(e.target.value)}}
                        className='w-full px-3 py-2 border rounded'
                        placeholder='Enter Password' />
                </div>

                <div className='mb-4'>
                    <button type='submit' className='w-full bg-red-600 text-white py-2'>Sign Up</button>
                </div>
            </form>
            <div className='text-center space-x-3'>
                <span className='text-gray-700'>Already Have an Account ?</span>
                <button className='text-red-800' onClick={openLogin}>Login</button>
            </div>
        </div>
    )
}

export default Register
