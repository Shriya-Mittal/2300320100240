const mongoose=require('mongoose');

const userSchema=new mongoose.Schema({
     email:{
        type:String,
        required:true,
        unique:true
    },
    name:{
        type:String,
        required:true
    },
    rollNo:{
        type:String,
        required:true,
        unique:true
    },
    accessCode:{
        type:String,
        required:true
    },
    clientId:{
        type:String,
        required:true,  
        unique:true
    },
    clientSecret:{
        type:String,
        required:true,
        unique:true
    },  
      


})
const userModel=mongoose.model('User', userSchema);
module.exports=userModel;