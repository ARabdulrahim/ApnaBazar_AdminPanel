import React, { useContext, useEffect } from 'react'
import Left from '../left/Left'
import { authContext } from '../../context/AuthProvider'
import AuthUser from '../../context/AuthUser';
import Navebar from './Navebar';
import { useNavigate } from 'react-router-dom';
import UpdateProfile from './UpdateProfile';

function Profile() {
  const navigate=useNavigate();
  const{handleFetchUserProfile, userProfile}=useContext(authContext);

  useEffect(()=>{
    handleFetchUserProfile();
  },[]);

  return (
    <div className='flex'>
      <Navebar/>
      <Left/>
      <div className='w-[80%]  h-screen flex justify-center border-l-2'>
      <div className="mt-20 bg-white h-[400px] w-[350px] shadow-lg rounded-lg overflow-hidden">
            <h2 className='text-center text-2xl font-semibold my-3'>User Profile</h2>
              <div className='flex justify-center '>
              <img src={userProfile.img} alt="img" className="h-[150px] w-[150px] h-48 rounded-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-xl">Username: {userProfile.name}</h3>
                <p className="text-gray-500 text-sm">Email: {userProfile.email}</p>
                {!userProfile.isAdmin ? <p className="text-gray-500 text-sm"> You are a admin</p> :""}
              </div>
             <div className='text-center'>
             <button onClick={()=> navigate(`/profile/${userProfile._id}`)} className='my-5 border-2 h-[45px] w-[150px] rounded bg-blue-500 text-white hover:bg-blue-400 cursor-pointer'>Update Profile</button>
             </div>
            </div>
      </div>
    </div>
  )
}

export default AuthUser(Profile);
