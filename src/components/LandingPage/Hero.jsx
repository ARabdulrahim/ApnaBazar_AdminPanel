import React from 'react'
import { useNavigate } from 'react-router-dom'

function Hero() {
    const navigate=useNavigate()
  return (
      <div className="min-h-screen flex justify-center items-center text-center bg-blue-600 text-white py-0">
       <div>
       <h1 className="text-4xl font-bold mb-4 ">Welcome to ApnaBajar!</h1>
        <p  className="text-xl mb-8">Sell the best products at the best prices.</p>
        <span onClick={()=> navigate("/home")} className="bg-yellow-500 text-gray-900 py-2 px-6 rounded-full text-lg cursor-pointer">Start Sell</span>
       </div>
      </div>
  )
}

export default Hero
