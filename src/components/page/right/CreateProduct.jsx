import React, { useContext, useState } from 'react'
import Left from '../left/Left'
import Navebar from './Navebar'
import { authContext } from '../../context/AuthProvider'
import AuthUser from '../../context/AuthUser'

function CreateProduct() {
  const[formData, setFormData]=useState({
    name:"", description:"", price:0, category:"", image:"", stock:0
  })
  const{handleCreateProduct}=useContext(authContext);

  const handleChange=(e)=>{
    setFormData((prev)=>({...prev, [e.target.name]: e.target.value}))
  }
  const handleSubmit=(e)=>{
    e.preventDefault();
    handleCreateProduct(formData);
  }
  return (
    <div className='flex '>
      <Left/>
      <div className='w-[80%] min-h-screen border-l-2'>
        <Navebar/>
        <div className='mt-10  py-10 mx-5 flex justify-center bg-white shadow-2xl'>
         
          <form onSubmit={handleSubmit}>
            <div className='flex flex-col mt-2'>
              <h1 className='text-center text-2xl font-semibold'>Create Product</h1>
              <label htmlFor="name" className='text-xl'>Product Name</label>
              <input type="text" name="name" id="name" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.name} onChange={handleChange}/>
            </div>
            <div className='flex flex-col mt-2'>
              <label htmlFor="description" className='text-xl'>Description</label>
              <textarea type="text" name="description" id="description" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.description} onChange={handleChange}/>
            </div>
            <div className='flex flex-col mt-2'>
              <label htmlFor="price" className='text-xl'>Price</label>
              <input type="text" name="price" id="price" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.price} onChange={handleChange}/>
            </div>
            <div className='flex flex-col mt-2'>
              <label htmlFor="category" className='text-xl'>Category</label>
              <input type="text" name="category" id="category" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.category} onChange={handleChange}/>
            </div>
            <div className='flex flex-col mt-2'>
              <label htmlFor="image" className='text-xl'>Image</label>
              <input type="text" name="image" id="image" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.image} onChange={handleChange}/>
            </div>
            <div className='flex flex-col mt-2'>
              <label htmlFor="stock" className='text-xl'>Stock</label>
              <input type="text" name="stock" id="stock" required className='border-2 p-2 h-[40px] w-[60vw] rounded' value={formData.stock} onChange={handleChange}/>
            </div>
            <button className='mt-5 border-2 rounded w-full h-[50px] bg-green-500 text-white cursor-pointer'>Create</button> 
          </form>
        </div>
      </div>
    </div>
  )
}

export default AuthUser( CreateProduct);
