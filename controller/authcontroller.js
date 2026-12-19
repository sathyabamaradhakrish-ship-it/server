const User = require("../model/user");

const registeruser=async(req,res)=>{
        try{
            const{name,email,password}=req.body
            const newUser=new User({
                name,
                email,
                password
            })
            // save the user to database
            const saveuser=await newUser.save();
            console.log(saveuser)
            res.status(201).json({'message':'Register succesfull',user:saveuser})
        }catch(error){
             res.status(500).json({'message':'error in register',error:error.saveuser})
        }
    }
module.exports={registeruser};