const User = require("../model/user");

const authcontroller = {
    registeruser:async(req,res)=>{
        try{
            const{name,email,password}=req.body
            const newUser=new User({
                name,
                email,
                password
            });
            // check if a user with the same email already exists
            const existingUser=await User.find({email});
            if(existingUser.length>0){
                // user already exist
                return res.status(500).json({'message':'user already exit'})
            }
            // save the user to database
            const saveuser=await newUser.save();
            console.log(saveuser)
            res.status(201).json({'message':'Register succesfull',user:saveuser})
        }catch(error){
             res.status(500).json({'message':'error in register',error:error.saveuser})
        }
    }
    }
module.exports = authcontroller;