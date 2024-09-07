import express from "express";
import Transaction from "../models/Transaction.js";

const router=express.Router();// Create a subrouter

router.get("/transactions",async(req,res)=>{//The get() method is used to define a route that responds to HTTP GET requests.
try{
const transactions=await Transaction.find().limit(50).sort({createdOn:-1});//the find() function is used to retrieve data from a MongoDB database
res.status(200).json(transactions);//if successfull
}catch(error){
res.status(404).json({message:error.message});
}

})

export default router;