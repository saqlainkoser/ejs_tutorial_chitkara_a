//this is index.js file 

const express = require('express')
const ejs = require("ejs")
const app = express()

app.set("view engine","ejs")
// app.set("views" ,"./views")

const data = {
    name:"shaan",
    email:"s@gmail.com",
    age:18
}

app.get("/",(req,res)=>{
    // res.send("Hello World")
    res.render("index.ejs",{data})
})

app.listen(3434,()=>{
    console.log("Server is running at http://localhost:3434")
})