import React from "react";
import"./Register.css"; 
import { Button } from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./config";

const Register=()=>{
   const[name,setName]=useState({name:'',email:'',fathername:"",mothername:"",course:"",mobilenumber:"",address:"",bloodgroup:"",gender:""})
      
      const handle=(e)=>{
           setName({...name,[e.target.name]:e.target.value})
      }
  
      const addItems= ()=>{
           axios.post(`${API_BASE_URL}/add`,name)
          console.log(name)
          
      }
    return(
        <>
        <div className="over"> 
        <div className="temp">
        <h1>MUTHAYAMMAL ENGINEERING COLLEGE RASIPURAM</h1>
        <h4> Register Form-637 408 namakkal Dt,Tamil Nadu,India.</h4>
        <div className="Box">
          Rigistration Form
        <input  onChange={handle} placeholder="Enter your Name" name='name'></input><br/>
        <input   onChange={handle} placeholder="Enter your Email" name='email'></input><br/>
        <input   onChange={handle} placeholder="Enter your FatherName" name='fathername'></input><br/>
        <input  onChange={handle} placeholder="Enter your MotherName" name='mothername'></input><br/>
        <input  onChange={handle} placeholder="Enter your course " name='course'></input><br/>
        <input  onChange={handle} placeholder="Enter your MobileNumber " name='mobilenumber'></input><br/>
        <input  onChange={handle} placeholder="Enter your Address" name='address'></input><br/>
        <input  onChange={handle} placeholder="Enter your bloodgroup" name='bloodgroup'></input><br/>
        <input  onChange={handle} placeholder="Enter your Gender" name='gender'></input><br/>
        <Button onClick={addItems}>submit</Button>
      </div>
        </div>
        </div>
        </>
    )
}
export default Register