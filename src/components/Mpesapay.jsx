import React, { useState } from 'react'
import image from '../logo.svg'
import { Navigate, useLocation } from 'react-router-dom'
import axios from 'axios';




const Mpesapay = () => {
  // declaring state variables
  const {product}=useLocation().state  ||{};
  const[phone,setPhone]=useState("")
  const[message,setMessage]=useState("")
  const[error,setError]=useState("")
  // 
  const img_url ="https://leonardhyrax.alwaysdata.net/static/images/"

  const handlesubmit=async(e)=>{
    e.preventDefault()
    setMessage("please wait as we are processing the transaction")
    try{
      // retrieving user and product detailes
      const formData=new FormData()
      formData.append("phone",phone)
      formData.append("amount",product.product_cost)

      // adding the base url
      const response=await axios.post("https://leonardhyrax.alwaysdata.net/api/mpesa_payment",formData)
      console.log(response.data)

    }catch(error){
      setError(error.message)

    }

  }

  
  return (
    <div className='row justify-content-center'>
      <h1 className='p-4'>LIPA NA MPESA</h1>
      <div className='col-md-6 card shadow card -margin p-2'>
      <div>
      <img src={img_url + product.product_photo} alt="{product.product_photo" className=' product_images ' id='images'/>
      <p className=''>product Name:{product.product_name}</p>
      <p className=''>product cost:{product.product_cost}</p>
       {/*bind values  */}
       {phone}
       {message}
       {error}

      {/* phone input */}
      <form action="" onSubmit={handlesubmit}>
        <input 
        type="tel"
        placeholder='Enter phone number' 
        className='' onChange={(e)=>setPhone(e.target.value)}/><br/><br />
        <button className='btn btn-dark' >
          Make Payment
        </button>
      </form>
      </div>
      </div>
      
    </div>
  )
}

export default Mpesapay
