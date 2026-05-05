require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const app = express();
app.use (express.json());
const port = process.env.PORT||5000;

async function dbconnection(){
    try{
     await mongoose.connect(process.env.DB_URL);
    console.log("connected!")
  } catch (error){
        console.log(error)
  }
}
const authRoutes= require("./routes/outhRouts")
//  app.get("route Name",(req,res)=>{})
    const authRoutes= require("./routes/authRoutes");
    app.use("/api",authRoutes);
    
 
dbconnection();
app.listen(port,()=>{
    console.log(`serveris running at port ${port}`);
});