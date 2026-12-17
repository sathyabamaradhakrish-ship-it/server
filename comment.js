const express=require('express');
const comment=express.Router();
comment.get('/',(request,response)=>{
    response.send({message:'comments'});
});
module.exports=comment;