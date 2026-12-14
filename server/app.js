const express = require("express");
const cors = require("cors")
const app = express();

app.use(express.json())
app.use(cors())
app.get("/",(req,res)=>{
    
    res.json("hello world");
})

app.get("/dummy",(req,res)=>{
    const data =    {
        message: "ayoo babai!!!!",
        name: "numaan ali khan bozai"
    }
    res.json(data);
})


// post request..

app.post('/login',(req,res)=>{
   const data = req.body;
   console.log(data);
   res.json(data);      
})

app.listen(process.env.PORT || 5000,()=>console.log('server is up!!!')
)
