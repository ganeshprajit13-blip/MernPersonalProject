const express=require("express")
const cors=require("cors")
const app=express()
const jwt = require('jsonwebtoken');
app.use(cors())
app.use(express.json())
app.get("/api/get",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"ok success"
    })
})
app.listen(5000,()=>{
    console.log("Server running on port 5K !!")
    console.log("Running..")


})