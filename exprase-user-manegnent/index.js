const express = require("express")
const app = express()
const cors = require('cors')
const port = process.env.PORT || 8000;

//middilware 
app.use(cors())
app.use(express.json());


const users = [
    {id: 1, name : "jhon de" , email : "example@gmail.com"},
    {id: 2, name : "jhon de" , email : "example@gmail.com"},
    {id: 3, name : "jhon de" , email : "example@gmail.com"}
]

app.get("/",(req,res)=>{
    res.send("hellow dear server")
})
app.get("/user",(req,res)=>{
    res.send(users)
})
app.post("/user",(req,res)=>{
    const newUser =req.body;
    newUser.id=users.length + 1;
    users.push(newUser)
    res.send({success:true,message: "hellow data how are you",data : newUser})
})


app.get("/products",(req,res)=>{
    res.send("hear is your products")
})

app.listen(port,()=>{
    console.log(`example app litchenar ${port}`)
})