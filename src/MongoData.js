import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { API_BASE_URL } from './config'

const MongoData = () => {
    const[name,setName]=useState({name:'',email:'',pass:"",stud_id:""})
    const[num,setNum]=useState({age:'',no:'',otp:""})
    const [userData,setUserData]=useState([])
   useEffect(()=>{
    axios.get(`${API_BASE_URL}/add`)
    .then(res=>setUserData(res.data))
    .catch((err)=>{
      console.log(err.message)
      sessionStorage.setItem("name","pradeep")
    })
   },[])
   console.log(userData[0])



   const checkLogin =()=>{
    if(String(userData[0]?.pass) === "1234"){
      console.log("Success")
   }
   else{
    console.log("Error Message")
   }
  }
  

    const handle=(e)=>{
         setName({...name,[e.target.name]:e.target.value})
    }

    const new1=(e)=>{
      setNum({...num,[e.target.name]:e.target.value})
    }
    


    // eslint-disable-next-line no-unused-vars
    const addItems= ()=>{
         const setMerge=[name,num]
         axios.post(`${API_BASE_URL}/add`,setMerge)
        console.log(name)
        
    }
  return (
    <div>
      <h1>{sessionStorage.setItem("name","pradeep")}</h1>
      <input type="number" onChange={handle} placeholder='Enter your id' name='stud_id'/><br/>
      <input onChange={handle} placeholder='Enter your name' name='name'/><br/>
      <input onChange={handle} placeholder='Enter your email' name='email'/><br/>
      <input onChange={handle} placeholder='Enter your password' name='pass'/><br/>
      <input onChange={new1} placeholder='Enter your age' name='age'/>  <br/>
      <input onChange={new1} placeholder='Enter your Number' name='no'/>  <br/>
      <input onChange={new1} placeholder='Enter your Otp' name='otp'/>    <br/>
      <button onClick={checkLogin}>POST</button>
    </div>
  )
}

export default MongoData