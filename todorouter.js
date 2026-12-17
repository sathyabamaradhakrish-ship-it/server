const express=require('express');
const todorouter=express.Router();
todorouter.get('/',(request,response)=>{
    response.send({message:'helloworld!'});
})
module.exports=todorouter;