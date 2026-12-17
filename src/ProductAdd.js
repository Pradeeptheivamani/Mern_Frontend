import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import{BrowserRouter as Router,Route,Routes, Link} from 'react-router' 
import { Button } from "@mui/material";
import Order from "./Order";
import OrderTimeline from "./OrderTimeline";
 const ProductAdd =()=>{

 const[om,setOm]=useState({name:'',device:'',OrderId:''})

   useEffect(()=>{
    axios.get('http://localhost:5000/pr')
    .then(res=>setOm(res.data))
    .catch((err)=>{
      console.log(err.message)
      
    })
   },[])
   const handle=(e)=>{
         setOm({...om,[e.target.name]:e.target.value})
      axios.post('http://localhost:5000/pr',om)    
    }

   


    return(
        <div style={{"bacground-color":"yellow",height:"100%"}}>
        <h1>Product Add</h1>

       ORDER NAME<input  placeholder="enter Name" om='name' ></input><br/>
            ORDER DEVICE<input  placeholder="Product " om='device' ></input><br/>
            ORDER ID<input  placeholder="Product id" om='OrderId' ></input><br/>
            <Button>Add</Button>
            <h1>Order Details</h1>
            <h5>order Status</h5>
            <p>{om.name}</p>
               <p>{om.device}</p>
                  <p>{om.OrderId}</p>
        </div>
    )
 }
 export default ProductAdd