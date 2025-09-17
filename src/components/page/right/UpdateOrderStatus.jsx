import React, { useContext, useEffect, useState } from 'react'
import Left from '../left/Left'
import Navebar from './Navebar'
import AuthUser from '../../context/AuthUser'
import { authContext } from '../../context/AuthProvider';
import { useParams } from 'react-router-dom';

function MaintainOrderStatus() {
      const [formData, setFormData] = useState({isPaid: "", isDelivered: "", orderTracker:""});
      const {id}=useParams();

      const{handleFetchUniqueOrder,  handleUpdateOrderStatus, uniqueOrder}=useContext(authContext);

    const handleChange = (e) => {
        setFormData((prevData) => ({ ...prevData, [e.target.name]: e.target.value}));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        handleUpdateOrderStatus(id, formData);
    };

     useEffect(()=>{
        if(uniqueOrder){
            setFormData({
                isDelivered:uniqueOrder.isDelivered || "",
                isPaid:uniqueOrder.isPaid || "",
                orderTracker:uniqueOrder.orderTracker || "",
            })
        }
     },[uniqueOrder]);

    useEffect(()=>{
       handleFetchUniqueOrder(id);
    },[id]);
  return (
    <div className='flex'>
      <Left/>
      <div className='w-[80%] min-h-screen'>
      <div className='mt-20'>
      <div className="mt-30 max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold text-center mb-6">Update Order Status</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label  htmlFor="isPaid" className="block text-sm font-medium text-gray-700">Balance Paid</label>
                    <select name="isPaid" value={formData.isPaid} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
                        <option >Slect Status</option>
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                    </select>
                </div>

                <div className="mb-4">
                <div className="mb-4">
                    <label htmlFor="isPaid" className="block text-sm font-medium text-gray-700">Order Delivered</label>
                    <select name="isDelivered" value={formData.isDelivered} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
                        <option>Slect Status</option>
                        <option value="No">No</option>
                        <option value="Yes">Yes</option>
                    </select>
                </div>
                </div>

                <div className="mb-4">
                <div className="mb-4">
                    <label htmlFor="isPaid" className="block text-sm font-medium text-gray-700">Order Tracker</label>
                    <select name="orderTracker" value={formData.orderTracker} onChange={handleChange} className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
                        <option >Slect Status</option>
                        <option value="Order Confirmed">Order Confirmed </option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out For Delivery">Out For Delivery</option>
                        <option value="Delivered">Delivered</option>
                    </select>
                </div>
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

export default AuthUser(MaintainOrderStatus);
