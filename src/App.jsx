import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from "./components/page/Home"
import CreateProduct from './components/page/right/CreateProduct';
import ShowProduct from './components/page/right/ShowProduct';
import OrderProduct from './components/page/right/OrderProduct';
import AuthProvider from './components/context/AuthProvider';
import UpdateProduct from './components/page/right/UpdateProduct';
import Register from './components/LandingPage/Register';
import Login from './components/LandingPage/Login';
import LandingPage from './components/LandingPage/LandingPage';
import { ToastContainer } from 'react-toastify';
import Profile from './components/page/right/Profile';
import UpdateProfile from './components/page/right/UpdateProfile';
import MaintainOrderStatus from './components/page/right/UpdateOrderStatus';
import ViewUniqueOrder from './components/page/right/ViewUniqueOrder';


function App() {

  return (
   <BrowserRouter>
   <AuthProvider>
   <Routes>
    <Route path='/' element={<LandingPage/>}/>
    <Route path='/profile' element={<Profile/>}/>
    <Route path='/profile/:id' element={<UpdateProfile/>}/>
    <Route path='/Home' element={<Home/>}/>
    <Route path='/register' element={<Register/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/new' element={<CreateProduct/>}/>
    <Route path='/show' element={<ShowProduct/>}/>
    <Route path='/show/:id' element={<UpdateProduct/>}/>
    <Route path='/order' element={<OrderProduct/>}/>
    <Route path='/order/:id' element={<ViewUniqueOrder/>}/>
    <Route path='tractOrder/:id' element={<MaintainOrderStatus/>}/>
   </Routes>
   <ToastContainer/>
   </AuthProvider>
   </BrowserRouter>
  )
}

export default App
