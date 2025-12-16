import React, { useRef } from 'react'
import '../CSS/AddProduct.css'
import { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios'

const AddProduct = () => {
  const [title,setTitle]= useState('')
  const [brand,setBrand]= useState('')
  const [price,setPrice]= useState('')
  const [discountPrice,setDiscountPrice]= useState('')
  const [ratings,setRatings]= useState('')
  const [category,setCategory]= useState('')
  const [file,setFile]= useState(null)
  const [description,setDescription]= useState('')
  const imageRef= useRef(null)

  console.log({title,brand,price,discountPrice,ratings,file,description});

  const addProduct= async(e)=>{
    if (!file) {
    toast.error("Please select an image!");
    return;
  }
      e.preventDefault();
          try {
          const formData= new FormData();
      formData.append("title",title)
      formData.append("brand",brand)
      formData.append("price",price)
      formData.append("discountPrice",discountPrice)
      formData.append("ratings",ratings)
      formData.append("category",category)
      formData.append("image",file)
      formData.append("description",description)

       const response =await axios.post("http://localhost:3004/api/product/addProduct",formData,{
         headers:{
          "Content-Type": "multipart/form-data",
        },
       })
     toast.success(response.data.message)
     console.log(response.data.message)
     setTitle('')
     setBrand('')
     setPrice('')
     setDiscountPrice('')
     setRatings('')
     setCategory('')
     setFile(null) 
     setDescription('')    
     if(imageRef.current){
      imageRef.current.value='';
     }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");  
      }

    }
  

  const handleReset=()=>{
    setTitle('')
      setBrand('')
     setPrice('')
     setDiscountPrice('')
     setRatings('')
     setCategory('')
    setFile(null) 
    setDescription('') 
    if(imageRef.current){
      imageRef.current.value='';
     }
  }

  return (
    <div className='w-full  flex justify-center'>
     <div className="min-w-[450px] min-h-[350px] bg-white">
        <form action="" onSubmit={addProduct} className='p-5'>
          <h2 className='font-semibold text-2xl'>Add Products</h2>
            <div className="flex gap-x-5">
            <div className="form-field">
                <label htmlFor="title">Product Name:</label><br />
                <input type="text" name="title" value={title} onChange={(e)=>setTitle(e.target.value)}  id="title" placeholder='Enter Product Name'/>
            </div>
            <div className="form-field">
                <label htmlFor="brand">Product Brand:</label><br />
                    <input type="text" name="brand" value={brand}  onChange={(e)=>setBrand(e.target.value)} id='brand' placeholder='Enter Product Brand'/>
            </div>
            </div>

            <div className="flex gap-x-5">
            <div className="form-field">
                 <label htmlFor="price">Product Price:</label><br />
                    <input type="text" name="price" id='price' value={price} onChange={(e)=>setPrice(e.target.value)} placeholder='Enter Product Price'/>
            </div>
            <div className="form-field">
                 <label htmlFor="discountPrice">Discount Price:</label><br />
                    <input type="text" name="discountPrice" id='discountPrice' value={discountPrice} onChange={(e)=>setDiscountPrice(e.target.value)} placeholder='Enter Product price'/>
            </div>
            </div>

            <div className="flex gap-x-5">
            <div className="form-field">
                 <label htmlFor="ratings">Product Rating:</label><br />
                    <input type="text" name="ratings" id='ratings' value={ratings} onChange={(e)=>setRatings(e.target.value)} placeholder='Enter Product Rating'/>

            </div>
            <div className="form-field">
                 <label htmlFor="image">Product Image:</label><br />
                    <input type="file" name="image" ref={imageRef} onChange={(e)=>setFile(e.target.files[0])} id='image'/>

            </div>
            </div>
             <div className="form-field">
              <label htmlFor="image">Product Category:</label><br />
              <select name="category" id="category" value={category} onChange={(e)=>setCategory(e.target.value)}>
              <option value="">--Select Category--</option>
              <option value="Laptop">Laptops</option>
              <option value="Shirt">Shirts</option>
              <option value="Jean">Jeans</option>
              <option value="Mobile">Mobiles</option>
              <option value="Electronic">Electronics</option>
              <option value="Shoe">Shoes</option>
              <option value="Watch">Watches</option>
              <option value="Bag">Bags</option>
              <option value="Toy">Toys</option>
              <option value="Grocery">Groceries</option>
              </select>
            </div>
            <div className="form-field flex flex-col gap-y-3">
                 <label htmlFor="description">Product Description:</label>
                 <textarea name="description" id="description" cols="30" rows="5" value={description} onChange={(e)=>setDescription(e.target.value)} placeholder='Enter Product Description'></textarea>
            </div>
            <div className="form-field flex gap-x-4">
                <button type="submit" className='bg-green-500 text-white w-[120px] p-2 rounded '>Submit</button>
                <button type="button" onClick={handleReset} className='bg-orange-500 text-white w-[120px] p-2 rounded '>Reset</button>
            </div>
        </form>
     </div>
     <ToastContainer
  position="top-right"
  autoClose={3000}
  hideProgressBar={false}
  newestOnTop={false}
  closeOnClick
  rtl={false}
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="colored"
/>

    </div>
    
  )
}

export default AddProduct