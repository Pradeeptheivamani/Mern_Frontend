import React, { useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "./config";

const Adder = () => {
    const [formData, setFormData] = useState({
        name: "",
        price: "",
        status: "",
        qty: ""
    });

    const handle = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const Change = (e) => {
       

        axios.post(`${API_BASE_URL}/addProduct`, formData)
           
                setFormData({
                    name: "",
                    price: "",
                    status: "",
                    qty: ""
                });
            
        
    }

    return (
        <div style={{backgroundColor:"Lightblue",width:"100%",height:"1000vh"}}>
            <h1>Admin Page</h1>
            <form onSubmit={Change}>
                <h2>Add products</h2>
                <input value={formData.name} onChange={handle} placeholder="Product Name" name="name" required /><br />
                <input  value={formData.price}  onChange={handle} placeholder="Product price"  name="price" required    /><br />
                  <input value={formData.status} onChange={handle} placeholder="Product status" name="status" required/><br />  
                    
                    <input value={formData.qty} onChange={handle} placeholder="Product qty"
                    name="qty"
                    required
                /><br />
                   
                    
             
                
               
                <button type="submit">Add Product</button>
            </form>
        </div>
    );
};

export default Adder;
