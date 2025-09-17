import React, { useContext, useEffect } from 'react'
import Left from '../left/Left'
import Navebar from './Navebar'
import { authContext } from '../../context/AuthProvider'
import { useNavigate } from 'react-router-dom';
import AuthUser from '../../context/AuthUser';


function ShowProduct() {
  const{handleAllProduct, handleDeleteProuduct, allProduct}=useContext(authContext);
  const navigate=useNavigate();
 
  useEffect(()=>{
    handleAllProduct();
  },[])
  return (
    <div className='flex '>
      <Left/>
      <div className='w-[80%] min-h-screen border-l-2'>
        <Navebar/>
        <div className='mt-20'>
        {
           allProduct.map((el, idx)=>{
            return(
              <div key={idx} className='mt-5 mx-2 p-3 sm:flex justify-between gap-5'>
                <div className='flex justify-center'>
                  <img src={el.image} alt="" className='h-[200px] w-[200px] rounded'/>
                </div>
                <div className='text-xs md:text-sm font-semibold sm:w-[400px]'>
                 <p>name: {el.name}</p>
                 <p>Description: {el.description}</p>
                 <p>Categtory: {el.category}</p>
                 <p>Price: {el.price}</p>
                 <p>Stock: {el.stock}</p>
                </div>
                <div >
                <button onClick={()=> navigate(`${el._id}`)} className='font-semibold mr-3 border-2 h-[40px] w-[100px] rounded bg-green-500 text-white cursor-pointer'>Update</button>
                <button onClick={()=> handleDeleteProuduct(el._id)} className='font-semibold border-2 h-[40px] w-[100px] rounded bg-red-500 text-white cursor-pointer'>Delete</button>
                </div>
                </div>
            )
          })
        }
        </div>
      </div>
    </div>
  )
}

export default AuthUser(ShowProduct);
