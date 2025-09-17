import React, { useContext } from 'react'
import { authContext } from '../../context/AuthProvider'
import { useNavigate } from 'react-router-dom';

function Navebar() {
  const navigate=useNavigate();
  const{handleLogoutUser}=useContext(authContext);
  return (
    <div className='w-[80%] border-l-2 border-black py-4 bg-red-500 text-white fixed top-0  right-0 z-10'>
     <div className='flex justify-end gap-5 mx-5 text-xl'>
     <p onClick={handleLogoutUser} className='cursor-pointer'>Logout</p>
     <p onClick={()=> navigate("/")} className='cursor-pointer'>Home</p>
     </div>
    </div>
   
  )
}

export default Navebar
