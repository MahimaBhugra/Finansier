import express from "express";
import Product from "../models/Product.js";

const router=express.Router();// Create a subrouter

router.get("/products",async(req,res)=>{//The get() method is used to define a route that responds to HTTP GET requests.
try{
const products=await Product.find();//the find() function is used to retrieve data from a MongoDB database
res.status(200).json(products);//if successfull
}catch(error){
res.status(404).json({message:error.message});
}

})

export default router;