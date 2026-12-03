// import express from 'express'
const express=require("express")
const app=express()
const port=3000

app.use(express.static("public"))

app.listen(port,()=>{
    console.log(`listening on port ${port}`);
})

app.get('/',(req,res)=>{
    console.log("hello fro get");
    res.send("Hello world")
}).post('/',(req,res)=>{
    console.log("hello from post");
    res.send("hello world from post")
})

app.put("/",(req,res)=>{
    console.log("hello bhai from put");
    res.send("hey bhaiii")
})

app.get("/index",(req,res)=>{
    console.log("Sending message using sendfile")
    res.sendFile("templates/index.html",{root:__dirname})
})