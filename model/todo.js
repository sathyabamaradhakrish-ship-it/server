const mongoose=require('mongoose');
const todoschema=new mongoose.Schema({
    title:String,
    description:{
        type:String
    },
    isDone:{
        type:Boolean,
        default:false
    }
})
module.exports=mongoose.model('Todo',todoschema,'todos')

