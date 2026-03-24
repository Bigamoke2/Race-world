import axios from 'axios';
import React , {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';
import Mycarousel from './Mycarousel';

const Getcars = () => {

   // declaring state variables
  const[products,setProducts]=useState([]);
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")

  // image url
  const img_url="https://leonardhyrax.alwaysdata.net/static/images/"

  // navogation
  const navigate=useNavigate()


  // function to call products
  const getProducts= async()=>{
    setLoading("please wait as we retrieve product")
    try{
      const response=await axios.get("https://leonardhyrax.alwaysdata.net/api/get_product_details")
      setProducts(response.data)
      setLoading("")
    }catch (error){
      setError(error.message)

    }
  }


  // useEffect to retrieve product automatically
  useEffect(()=>{
    getProducts()
  },[]);
  return (
    <div>
      <div className='row'>
        <h3>Get all cars</h3>
        <Mycarousel/>

        {/* designing products card */}
        
    {/* binding */}
     {loading}
     {error}

      {/*designing products  */}
      {products.map((product)=>(
        <div className='col-md-3 justify-content-center mb-4'>
          <img className='mt-2 product_image' src={img_url + product.product_photo} alt={product.product_photo} /><br />

        {/* product details */}
        <div className='card-body'>
          <h5>{product.product_name}</h5><br /><br />
          <p>{product.product_description}</p><br /><br />
          <b className='text-warning'> ksh.{product.product_cost}</b><br /><br />
          <button className='btn btn-dark mt-2 w-100' onClick={()=>navigate("/makepayment",{state:{product}})}>Purchase Now</button>
        </div>
      </div>
      ))}
      </div>
      

      
    </div>
  )
}

export default Getcars
