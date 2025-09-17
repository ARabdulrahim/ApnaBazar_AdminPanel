import React, { useContext, useState } from 'react';
import Navebar from './Navebar';
import { authContext } from '../context/AuthProvider';
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';

const Login = () => {
    const [formData, setFormData] = useState({email: '', password: ''});
    const navigate=useNavigate();
    const{handleLoginUser}=useContext(authContext);

    const handleChange = (e) => {
        setFormData((prevData) => ({ ...prevData, [e.target.name]: e.target.value}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleLoginUser(formData)
    };

    return (
        <div className='min-h-screen bg-blue-500 py-20'>
            <Navebar/>
            <div className=" max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
            <form onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Password Field */}
                <div className="mb-4">
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <p>Don't have account <button onClick={()=> navigate("/register")} className='mb-2 text-blue-600 font-semibold cursor-pointer'>Register</button></p>
                {/* Submit Button */}
                <div className="mb-4">
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500"
                    >
                        Login
                    </button>
                </div>
            </form>
        </div>
        <Footer/>
        </div>
    );
};

export default Login;
