import React from 'react';
import Sidebar from '../Components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import AddProduct from './AddProduct';
import ViewProduct from './ViewProduct';
import ModifyProduct from './ModifyProduct';

const DashBoard = () => {
  return (
    <div className='w-full flex justify-center items-center flex-col gap-y-[50px]'>
      <Sidebar />
      <div className="absolute left-0 top-[60px] flex-1 p-6 text-black w-full items-center justify-center bg-gray-100 min-h-[90vh]">
        <Routes>
          <Route index element={<Home />} />
          <Route path='home' element={<Home />} />
          <Route path='addProduct' element={<AddProduct />} />
          <Route path='viewProduct' element={<ViewProduct />} />
          <Route path='modifyProduct/:id' element={<ModifyProduct />} />
        </Routes>
      </div>
    </div>
  );
};

export default DashBoard;
