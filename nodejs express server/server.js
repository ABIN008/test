const express=require("express");

const app=express();
const PORT=3000;

app.use(express.json())

app.get('/',(req,res)=>{
    res.status(200).json({
        message:"server"
    })
})

app.listen(PORT,()=>{
    console.log(`server running at ${PORT}`)
})