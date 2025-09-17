import React, { useContext, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import Left from '../left/Left';
import Navebar from './Navebar';
import { authContext } from '../../context/AuthProvider';
import AuthUser from '../../context/AuthUser';


function ViewUniqueOrder() {
    const navigate=useNavigate();
    const{id}=useParams();
    const {handleFetchUniqueOrder, uniqueOrder} =useContext(authContext);

    useEffect(()=>{
        handleFetchUniqueOrder(id);
    },[id]);

  return (
    <>
    <div className='flex min-h-screen '>
    <Left/>
    <div className='w-[80%]  border-l-2'>
        <Navebar/>
        <div className=' flex justify-center mt-30 mx-2'>
        {uniqueOrder ? (
            uniqueOrder.orderItems && uniqueOrder.orderItems.length > 0 ? (
                <div className='shadow-2xl p-2'>
                    {uniqueOrder.orderItems.map((el, idx) => (
                        <div key={idx} className=" mb-4 flex justify-between sm:justify-evenly  gap-5">
                            <div>
                                <img
                                    src={el.product.image}
                                    alt={el.product.name}
                                    className='h-[150px] sm:h-[250px] w-[150px] sm:w-[300px] rounded'
                                />
                            </div>
                            <div className='w-[200px] sm:w-[500px]'>
                                <h1 className='text-[1rem] font-semibold'>Product Info</h1>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Name:</strong> {el.product.name}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Description:</strong> {el.product.description}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Price:</strong> ₹{el.product.price}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Quantity:</strong> {el.quantity}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Total Price:</strong> ₹{uniqueOrder.totalPrice}</p>
                            </div>
                        </div>
                    ))}

                    <div className='sm:flex justify-between sm:justify-evenly gap-5'>

                    <div className="mt-4">
                        <h1 className='text-[1rem] font-semibold'>Client Information</h1>
                        {uniqueOrder.user ? (
                            <>
                                <p className='text-xs sm:text-[0.9rem]'><strong>name :</strong> {uniqueOrder.user.name}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Email:</strong> {uniqueOrder.user.email}</p>
                            </>
                        ) : (
                            <p>No User Informations available.</p>
                        )}
                    </div>
                    <div className="mt-4">
                        <h1 className='text-[1rem] font-semibold'>Shipping Address</h1>
                        {uniqueOrder.shippingAddress ? (
                            <>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Street:</strong> {uniqueOrder.shippingAddress.street}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>City:</strong> {uniqueOrder.shippingAddress.city}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Postal Code:</strong> {uniqueOrder.shippingAddress.postalCode}</p>
                                <p className='text-xs sm:text-[0.9rem]'><strong>Country:</strong> {uniqueOrder.shippingAddress.country}</p>
                            </>
                        ) : (
                            <p>No shipping address available.</p>
                        )}
                    </div>

                    <div className="mt-4">
                        <h1 className='text-[1rem] font-semibold'>Order Status</h1>
                        <p className='text-xs sm:text-[0.9rem]'><strong>Payment Method:</strong> {uniqueOrder.paymentMethod}</p>
                        <p className='text-xs sm:text-[0.9rem]'><strong>Order Delivered:</strong> {uniqueOrder.isDelivered}</p>
                        <p className='text-xs sm:text-[0.9rem]'><strong>Balance Paid:</strong> {uniqueOrder.isPaid}</p>
                        <p className='text-xs sm:text-[0.9rem]'><strong>Order Tracker:</strong> {uniqueOrder.orderTracker}</p>
                        <div className='text-center py-2'>
                        <button onClick={()=> navigate(`/tractOrder/${uniqueOrder._id}`)} className='border-2 h-[35px] w-[100px] rounded bg-green-500 text-white cursor-pointer'>Track order</button>
                        </div>
                    </div>
                    </div>
                </div>
            ) : (
                <p>No items found in this order.</p>
            )
        ) : (
            <p>Loading order details...</p>
        )}
    </div>
      </div>
   
  </div>
</>
  )
}

export default AuthUser(ViewUniqueOrder);
