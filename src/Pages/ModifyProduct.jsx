import axios from 'axios'
import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { ToastContainer } from 'react-toastify';
import {  toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link, useNavigate, useParams } from 'react-router-dom'
// import { trusted } from 'mongoose';

const ModifyProduct = () => {
    const {id}= useParams()
    const [loading,setLoading]= useState(true)
    const [image,setImage]= useState(null)
    const navigate= useNavigate()
    // const imageRef= useRef(null)
    const [product,setProduct]= useState({
        title:"",
        brand:"",
        price:"",
        discountPrice:"",
        ratings:"",
        category:"",
        description:"",
        imageUrls:""
    })
    useEffect(()=>{
        const fetchProduct= async()=>{
            try {
                const response= await axios.get(`http://localhost:3004/api/product/getProductById/${id}`)
                setProduct(response.data.data)
              console.log("Fetched product:", response.data.data); // ✅ Debug log

            } catch (error) {
             console.error("Failed to fetch land:", error);
            }
            finally{
                setLoading(false)
            }
        }
        fetchProduct()
    },[id])

    const handleChange= (e)=>{
        setProduct({ ...product, [e.target.name]: e.target.value })
    }

    const handleSubmit= async(e)=>{
        e.preventDefault()
        setLoading(true)
        try {
            const formData= new FormData()
            formData.append("title",product.title)
            formData.append("brand",product.brand)
            formData.append("price",product.price)
            formData.append("discountPrice",product.discountPrice)
            formData.append("ratings",product.ratings)
            formData.append("category",product.category)
            formData.append("description",product.description)
            
            if(image){
                formData.append("image",image)
            }
           const response= await axios.put(`http://localhost:3004/api/product/updateProduct/${id}`,formData,{
                headers: {
                "Content-Type": "multipart/form-data",
        },
            })
            console.log(response.data.message);
           alert(response.data.message);
           setTimeout(() => {
  navigate('/dashboard/viewProduct');
}, 2000); 
        } catch (error) {
       alert(error.response?.data?.message || "Something went wrong!");  
            
        }
        finally{
            setLoading(false)
        }
    }

    if (loading) {
    return (
      <div className="flex justify-center absolute top-[50%] left-[50%] text-center">
        <div role="status">
          <svg
            aria-hidden="true"
            className="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
            viewBox="0 0 100 101"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
              fill="currentColor"
            />
            <path
              d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
              fill="currentFill"
            />
          </svg>
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  return (
   <div className='w-full  flex justify-center'>
        <div className="min-w-[450px] min-h-[350px] bg-white">
           <form action="" onSubmit={handleSubmit} className='p-5'>
             <h2 className='font-semibold text-2xl'>Update Products</h2>
               <div className="flex gap-x-5">
               <div className="form-field">
                   <label htmlFor="title">Product Name:</label><br />
                   <input type="text" name="title" value={product.title || ""} onChange={handleChange}  id="title" />
               </div>
               <div className="form-field">
                   <label htmlFor="brand">Product Brand:</label><br />
                       <input type="text" name="brand" value={product.brand || ""}  onChange={handleChange} id='brand' />
               </div>
               </div>
   
               <div className="flex gap-x-5">
               <div className="form-field">
                    <label htmlFor="price">Product Price:</label><br />
                       <input type="text" name="price" id='price' value={product.price || ""} onChange={handleChange} />
               </div>
               <div className="form-field">
                    <label htmlFor="discountPrice">Discount Price:</label><br />
                       <input type="text" name="discountPrice" id='discountPrice' value={product.discountPrice || ""} onChange={handleChange} />
               </div>
               </div>
   
               <div className="flex gap-x-5">
               <div className="form-field">
                    <label htmlFor="ratings">Product Rating:</label><br />
                       <input type="text" name="ratings" id='ratings' value={product.ratings || ""} onChange={handleChange} />
   
               </div>
               <div className="flex flex-col">
               {product.imageUrls && (
              <div className="mb-2">
           <label>Current Image:</label><br />
    <img src={product.imageUrls} alt="Current" className="w-24 h-24 object-cover" />
  </div>
)}
               <div className="form-field">
                    <label htmlFor="image">Upload New Product Image:</label><br />
                       <input type="file" name="image"  onChange={(e)=>setImage(e.target.files[0])} id='image'/>
               </div>
               </div>
               </div>
                <div className="form-field">
                 <label htmlFor="image">Product Category:</label><br />
                 <select name="category" id="category" value={product.category || ""} onChange={handleChange}>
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
                    <textarea name="description" id="description" cols="30" rows="5" value={product.description || ""} onChange={handleChange}></textarea>
               </div>
               <div className="form-field flex gap-x-4">
                <Link to='/dashboard/viewProduct' className='bg-orange-500 text-center text-white w-[120px] p-2 rounded'>
                        BACK
                      </Link>
                   <button type="submit" className='bg-green-500 text-white w-[120px] p-2 rounded '>Submit</button>
               </div>
           </form>
        </div>
        <ToastContainer
     position="top-left"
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

export default ModifyProduct