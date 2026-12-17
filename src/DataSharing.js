import React, { useEffect, useState } from "react";
   import axios from 'axios'
   import { API_BASE_URL } from "./config";
const DataSharing=()=>{
    //const[name,setName]=useState(sessionStorage.getItem("name"||  ""))
    
const [storage,setStorage]=useState({
  name : sessionStorage.getItem("name")||"",
  price: sessionStorage.getItem("price")||"",
  status : sessionStorage.getItem("status")||"",
  qty : sessionStorage.getItem("qty")||"",
})
    const handleChange=(e)=>{
   //setName(e.target.value)
     //   sessionStorage.setItem("name",e.target.value)
       
     setStorage({ ...storage, [e.target.name]: e.target.value })

     sessionStorage.setItem(e.target.name,e.target.value)
    }


const PostData=()=>{
    axios.put(`${API_BASE_URL}/addProduct/${storage.name}`,storage)
}
useEffect(()=>{
        axios.get(`${API_BASE_URL}/addProduct`)
   .then(res=>console.log(res.data))     
},[])
    return(

        <>
        <h1>Login Page</h1>
    <form onSubmit={PostData}>
      <label></label>  <input name="name" onChange={handleChange} value={storage.name} placeholder="Enter your Name"></input><br/>
         <input name="price" onChange={handleChange} value={storage.price} placeholder="Enter your price"></input><br/>
          <input name="status" onChange={handleChange} value={storage.status} placeholder=" Enter your status "></input><br/>
           <input name="qty" onChange={handleChange} value={storage.qty} placeholder="Enter Your qty"></input>  <br/>
           <button type="submit">Post</button>
        </form>    
        </>
    )
}
export default DataSharing