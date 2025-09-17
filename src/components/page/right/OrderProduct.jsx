import React, { useContext, useEffect } from 'react'
import Left from '../left/Left'
import Navebar from './Navebar'
import AuthUser from '../../context/AuthUser'
import { authContext } from '../../context/AuthProvider'
import { useNavigate, useParams } from 'react-router-dom'

function OrderProduct() {
  const navigate=useNavigate();
  const{id}=useParams();
  const{handleFetchAllOrder, allOrder}=useContext(authContext);

  useEffect(()=>{
    handleFetchAllOrder();
  },[])
  return (
    <div className='flex min-h-screen '>
    <Left/>
    <div className='w-[80%] border-l-2'>
        <Navebar/>
        <div className='mt-20 mx-3 text-xs sm:text-sm '>
        {
            allOrder.map((el, idx)=>{
              return(
                <div key={idx} >
                    {el.orderItems.map((item, idx)=>{
                      return (
                        <div key={idx} onClick={()=> navigate(`${el._id}`)} className='mt-3 px-2 flex justify-between items-center bg-gray-200 gap-2 rounded-lg cursor-pointer'>
                         <div className='flex justify-center'>
                         <img src={item.product.image} alt="img" className='p-2 h-[50px] sm:h-[100px] w-[50px] sm:w-[100px] rounded-full'/> 
                         </div>

                         <div>
                          <h1 className='text-[0.6rem] sm:text-[1rem] font-semibold'>Client Info</h1>
                         <p className='text-[0.4rem] sm:text-[1rem]'>{el.user.name}</p>
                         </div>

                         <div className=''>
                          <h1 className='text-[0.6rem] sm:text-[1rem] font-semibold'>Product Info</h1>
                         <p className='text-[0.4rem] sm:text-[1rem]'>{item.product.name}</p>
                         </div>

                         <div>
                         <h1 className='text-[0.6rem] sm:text-[1rem] font-semibold'>Order Status</h1>
                         <p className='text-[0.4rem] sm:text-[1rem]'>{el.orderTracker}</p>
                         </div>
                        </div>
                       
                      )
                    })
                    
                    }
                 
                </div>
              )
            })
          }
        </div>
      </div>
   
  </div>
  )
}

export default AuthUser(OrderProduct);
