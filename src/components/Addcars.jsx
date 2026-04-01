import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Addcars = () => {
    {/* declaring state variables */}
  const[product_name,setProductName]=useState("")
  const[product_Description,setProductDescription]=useState("")
  const[product_cost,setProductCost]=useState("")
  const[product_photo,setProductPhoto]=useState("")

  // STATUS messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSuccess]=useState("")

  // function add product to database
  const handleSubmit = async(e)=>{
    e.preventDefault()
    setLoading("please wait")
    
    try{
      // retrieving product details
      const formData = new FormData();
      formData.append('product_name',product_name)
      formData.append('product_description',product_Description)
      formData.append('product_cost',product_cost)
      formData.append('product_photo',product_photo)

      // adding base url to post data
      const response=await axios.post("https://leonardhyrax.alwaysdata.net/api/add_product",formData)
      setSuccess(response.data.success)



    }catch(error) {
      setError(error.message)

    }
  }
  return (
    <div>
        <div  className='row justify-content-center'>
        <div className='col-md-6 card shadow m-2 p-4'>
        <h1>Add bikes</h1>


        <nav>
            <Link to="/">Get All bikes</Link>
        </nav>

        {/* form */}
        <form action="" id='form2' onSubmit={handleSubmit}>
        <input type="text"
         placeholder='product name' 
         className='formcontrol w-100' 
         onChange={e=>setProductName(e.target.value)}
         required/><br /><br />

        <textarea name="" id="" 
        placeholder='product description'
        className='w-100'
        onChange={e=>setProductDescription(e.target.value)}
        required
        ></textarea><br /><br />

        <input 
        type="number" 
        placeholder='product cost'
         className='formcontrol w-100'
         onChange={e=>setProductCost(e.target.value)}
         required
         /><br /><br />

        <input type="file" 
        placeholder='product photo' 
        className='formcontrol w-100'
        onChange={e=>setProductPhoto(e.target.files[0])}
        required
        id='but'/><br /><br />
        <input type="submit" value="Add product" className='btn btn-primary' id='but1'/><br />
        </form>
      
    </div>
    </div>
    </div>
  )
}

export default Addcars
