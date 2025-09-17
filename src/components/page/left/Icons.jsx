import React, { useState } from 'react'
import { MdCreateNewFolder } from "react-icons/md";
import { FaFirstOrderAlt } from "react-icons/fa";
import { BiShow } from "react-icons/bi";
import { useNavigate } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";


function Icons() {
  const[toggle, setToggle]=useState("");
  const navigate=useNavigate();

  const handleToggle=(data)=>{
    setToggle(data);
  }

  return (
    <div className='py-10'>
      <div className='p-2'>
      <div onClick={()=> {handleToggle("p"); navigate("/profile")}} className='flex gap-2 cursor-pointer hover:text-black'>
        <CgProfile className='text-4xl mt-4 '/>
        <span className='hidden sm:block text-sm md:text-xl  mt-6 md:mt-5'>Profile</span>
        </div>
        <div onClick={()=> navigate("/new")} className='flex gap-2 cursor-pointer hover:text-black'>
        <MdCreateNewFolder className='text-4xl mt-4'/>
        <span className='hidden sm:block text-sm md:text-xl  mt-6 md:mt-5'>Create Product</span>
        </div>
        <div onClick={()=> navigate("/show")} className='flex gap-2 cursor-pointer hover:text-black'>
        <BiShow className='text-4xl mt-4'/>
        <span className='hidden sm:block text-sm md:text-xl mt-6 md:mt-5'>View Product</span>
        </div>
        <div onClick={()=> navigate("/order")} className='flex gap-2 cursor-pointer hover:text-black'>
        <FaFirstOrderAlt className='text-4xl mt-4'/>
        <span className='hidden sm:block text-sm md:text-xl  mt-6 md:mt-5 '>Orders</span>
        </div>
      </div>
    </div>
  )
}

export default Icons
Icons