import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Signup = () => {
    // declaring state variables
const[username,setUsername]=useState("")
const[email,setEmail]=useState("")
const[phonenumber,setPhonenumber]=useState("")
const[password,setPassword]=useState("")

// status messages
const[loading,setLoading]=useState("")
const[error,setError]=useState("")
const[success,setSucces]=useState("")


// funtion to submit
  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading("please wait...");
    
  
    try{
    // retrieving user details
    const formData=new FormData();
    formData.append("username",username)
    formData.append("email",email)
    formData.append("phone",phonenumber)
    formData.append("password",password)

    // adding base url
    const response=await axios.post("http://leonardhyrax.alwaysdata.net/api/signup",formData);

    setSucces(response.data.Successs)
    setLoading("")

    }catch(error){
      setError(error)

    }
  }
  return (
    <div>
        <div>
            <h1>Sign up </h1>
        {/* binding values from username */}
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        </div>
     <form action="" id='form2' onSubmit={handleSubmit}><br />
        <input type="text" placeholder='Enter username' className='form-control' onChange={(e)=>setUsername(e.target.value)} /><br /><br />
        <input type="text" placeholder='Enter email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br /><br />
        <input type="text" placeholder='Enter phone number' className='form-control' onChange={(e)=>setPhonenumber(e.target.value)}/><br /><br />
        <input type="text" placeholder='Enter password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br /><br />
        <input type="submit" value="sign up" /><br />


        {/* incase you dont have an account */}
        <Link to="/Signin">if already have an account</Link>
        
    </form> 
    </div>
  )
}

export default Signup
