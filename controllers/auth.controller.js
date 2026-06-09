const userModel=require('../models/user.model');
const jwt=require('jsonwebtoken');
const bcryptjs=require('bcryptjs');
async function registerUser (req,res){
    const{email,rollNo,name,accessCode,clientId,clientSecret}=req.body;

    const isUserAlreadyExists=await userModel.findOne({
       $or:[
        {email},
        {rollNo}
       ]
    });
    if(isUserAlreadyExists){
        return res.status(409).json({
            message:'User already exists with this email or roll number'
        })
    }

    const hash=await bcryptjs.hash(password,10);

    const user=await userModel.create({
        email,rollNo,name,accessCode,clientId,clientSecret:hash
    })
    const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET)
    res.cookie('token',token)

    res.status(201).json({
        message:'User registered successfully',
        user:{
            id:user._id,
            email:user.email,
            rollNo:user.rollNo,
            name:user.name,
            accessCode:user.accessCode,
            clientId:user.clientId,
            clientSecret:user.clientSecret,
            role:user.role
        }
    })

}

async function loginUser(req,res){
    const{email,rollNo,name,accessCode,clientId,clientSecret}=req.body;
    const user=await userModel.findOne({
         $or:[
            {email},
            {rollNo}
         ]  
    });
    if(!user){
        return res.status(401).json({   
            message:'User not found'
        })
    }
    const isMatch=await bcryptjs.compare(clientSecret,user.clientSecret);
    if(!isMatch){
        return res.status(401).json({
            message:'Invalid credentials'
        })
    }
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET);
    res.cookie('token',token);
    res.status(200).json({
        message:'User logged in successfully',
        
    })
}

async function logoutUser(req,res){
    res.clearCookie('token');
    res.status(200).json({
        message:'User logged out successfully'
    })
}   
module.exports={registerUser,loginUser,logoutUser}