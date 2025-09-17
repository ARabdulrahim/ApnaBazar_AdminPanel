import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { authContext } from '../context/AuthProvider';

function Navebar() {
    const{handleLogoutUser}=useContext(authContext);
    const navigate=useNavigate();
  return (
    <div className="bg-white shadow-lg py-3 px-3 sm:px-8 fixed top-0 right-0 left-0 z-10">
        <div className="container  sm:mx-auto flex justify-between items-center">
          <div onClick={()=> navigate("/")} className="text-xl sm:text-2xl font-semibold text-blue-500 cursor-pointer">ApnaBajar</div>
          <nav>
            <ul className="flex gap-2 sm:gap-5 text-gray-700">
              <li onClick={()=>navigate("/Home")} className="hover:text-blue-500 cursor-pointer">Home</li>
              {
                localStorage.getItem("token") ? <li onClick={handleLogoutUser} className="hover:text-blue-500 cursor-pointer">Logout</li> :
                <>
                <li onClick={()=>navigate("/register")} className="hover:text-blue-500 cursor-pointer">Register</li>
                <li onClick={()=>navigate("/login")} className="hover:text-blue-500 cursor-pointer">Login</li>
                </>
              }
            </ul>
          </nav>
        </div>

    </div>
  )
}

export default Navebar
