import { createContext, useContext, useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const baseurl='http://localhost:3030';
export const authContext=createContext({});

function AuthProvider({children}) {
    const[allProduct, setAllProduct]=useState([]);
    const[uniqProduct, setUniqProduct]=useState([]);
    const[userProfile, setUserProfile]=useState([]);
    const[allOrder, setAllOrder]=useState([]);
    const[uniqueOrder, setUniqueOrder]=useState([]);
    const navigate=useNavigate();

    // Handle register user
    const handleRegisterUser=async(formData)=>{
        try{
            const resp=await axios.post(`${baseurl}/user/register`, formData);
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/login")
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    // Handle login user
    const handleLoginUser=async(formData)=>{
        try{
            const resp=await axios.post(`${baseurl}/user/login`, formData);
            localStorage.setItem("token", JSON.stringify(resp.data.jwtToken));
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/home")
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //Handle fetch user profile
    const handleFetchUserProfile=async()=>{
        try{
            const resp=await axios.get(`${baseurl}/user/profile`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            setUserProfile(resp.data.user)
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //Handle update user profile
    const handleUpdateUserProfile=async(formData)=>{
        try{
            const resp=await axios.put(`${baseurl}/user/profile/update`, formData, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/profile")
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }
    // Handle logout user
    const handleLogoutUser=()=>{
        localStorage.clear();
        toast.success("User logout successfully!", {position: "top-center", autoClose: 2000, theme: "dark", });
        navigate("/login")
    }


    // Handle Fetch All prduct
    const handleAllProduct=async()=>{
        try{
            const resp=await axios.get(`${baseurl}/product/auther`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            setAllProduct(resp.data.product);
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    // Handle Fetch Unique product
    const handleFetchUniqueProduct=async(id)=>{
        try{
            const resp=await axios.get(`${baseurl}/product/${id}`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            setUniqProduct(resp.data.product);
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //handle create new product
    const handleCreateProduct=async(formData)=>{
        try{
            const resp=await axios.post(`${baseurl}/product/new`,{
                name: formData.name,
                description: formData.description,
                price: formData.price,
                category: formData.category,
                image: formData.image, 
                stock: formData.stock
            }, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/show");
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //handale update product
    const handleUpdateProduct=async(id, formData)=>{
        try{
            const resp=await axios.put(`${baseurl}/product/${id}`,{
                name: formData.name,
                description: formData.description,
                price: formData.price,
                category: formData.category,
                image: formData.image, 
                stock: formData.stock
            }, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/show");
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //handle delete product
    const handleDeleteProuduct=async(id)=>{
        try{
            const resp=await axios.delete(`${baseurl}/product/${id}`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //handle fetch all order
    const handleFetchAllOrder=async()=>{
        try{
            const resp=await axios.get(`${baseurl}/order/pOwner`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            setAllOrder(resp.data.order)
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    //handle fetch unique order
    const handleFetchUniqueOrder=async(id)=>{
        try{
            const resp=await axios.get(`${baseurl}/order/${id}`, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            setUniqueOrder(resp.data.order)
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    // handle update order status
    const handleUpdateOrderStatus=async(id, formData)=>{
        try{
            const resp=await axios.put(`${baseurl}/order/${id}`, formData, {headers: {Authorization: `bearer ${JSON.parse(localStorage.getItem("token"))}`}});
            toast.success(resp.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
            navigate("/order")
        }catch(err){
            toast.error(err.response.data.message, {position: "top-center", autoClose: 2000, theme: "dark", });
        }
    }

    let data={handleRegisterUser, handleLoginUser, handleLogoutUser, handleFetchUserProfile, handleUpdateUserProfile, 
        handleAllProduct , handleFetchUniqueProduct, handleCreateProduct, handleUpdateProduct, handleDeleteProuduct, 
        handleFetchAllOrder, handleFetchUniqueOrder, handleUpdateOrderStatus, userProfile, allProduct, uniqProduct, allOrder, uniqueOrder
    }

  return (
    <authContext.Provider value={data}>
        {children}
    </authContext.Provider>
  )
}

export default AuthProvider
// export const useAuthContext=useContext(authContext);