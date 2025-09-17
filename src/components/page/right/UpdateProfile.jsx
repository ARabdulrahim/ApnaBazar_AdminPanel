import React, { useContext, useEffect, useState } from 'react'
import Left from '../left/Left'
import { useNavigate, useParams } from 'react-router-dom';
import { authContext } from '../../context/AuthProvider';


function UpdateProfile() {
    const [formData, setFormData] = useState({name: '', img: ''});
    const navigate=useNavigate();
      const{handleFetchUserProfile, handleUpdateUserProfile, userProfile}=useContext(authContext);

    const handleChange = (e) => {
        setFormData((prevData) => ({ ...prevData, [e.target.name]: e.target.value}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleUpdateUserProfile(formData);
    };

     useEffect(()=>{
        if(userProfile){
            setFormData({
                name:userProfile.name ||"",
                img:userProfile.img ||""
            })
        }
     },[userProfile]);

    useEffect(()=>{
        handleFetchUserProfile();
    },[]);
  return (
    <div className='flex'>
      <Left/>
      <div className='w-[80%] min-h-screen'>
      <div className='mt-20'>
      <div className="mt-30 max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-6">Update Profile</h2>
            <form onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">name</label>
                    <input
                        id="name"
                        name="name"
                        type="name"
                        placeholder="Enter your email"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                {/* Password Field */}
                <div className="mb-4">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">Image</label>
                    <input
                        id="img"
                        name="img"
                        type="img"
                        placeholder="imgurl"
                        value={formData.img}
                        onChange={handleChange}
                        required
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                {/* Submit Button */}
                <div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-500"
                    >
                        Update
                    </button>
                </div>
            </form>
        </div>
        </div>
      </div>
      </div>
  )
}

export default UpdateProfile
