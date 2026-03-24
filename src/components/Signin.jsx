import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signin = () => {

// declaring state variables
  const[email, setEmail]=useState("")
  const[password, setPassword]=useState("")

  // status messages
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[success,setSucces]=useState("")

  // navigation
  const navigate= useNavigate()
  const handleSignin = async (e)=>{
    e.preventDefault()
    setLoading("Please wait...")
    try{
      // retreiving user data
      const formData = new FormData();
      formData.append("email",email)
      formData.append("password",password)
      // adding base url
      const response =await axios.post("https://leonardhyrax.alwaysdata.net/api/signin",formData);

      if(response.data.user){
        setSucces(response.data.message)
        setLoading("")
        localStorage.setItem("user",JSON.stringify(response.data.user))
        // navigation on succesful signin 
        navigate("/")
      }

    }catch (error){
      setError(error)

    }

  }
  return (
    <div>
        <div>
            <h3>signin</h3>
        {loading}<br/>
        {error}<br/>
        {success}<br/>
        </div>
      <form action="" id='form' onSubmit={handleSignin}>
        <input type="text" placeholder='Enter your email' className='form-control' onChange={(e)=>setEmail(e.target.value)}/><br /><br />
        <input type="text" placeholder='Enter Password' className='form-control' onChange={(e)=>setPassword(e.target.value)}/><br /><br />
        <input type="submit" value="sign in" className='form-control' />
        {/* incase you don't have an account */}
        <Link to="/Signup">Do not have an account/ Signup</Link>
      </form>
    </div>
  )
}

export default Signin
