const mongoose = require('mongoose')
const Buyer = require('../models/buyer.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

module.exports.login =async (req,res) => {
    try{
        let{email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({message:"please fill all section"})
        }else{
            let buyer = await Buyer.findOne({email:email})
            if(!buyer) {
                return res.status(400).json({message:"invalid email"})
            }else{
                let isvalidpassword = await bcrypt.compare(password,buyer.password)
                if(!isvalidpassword){
                    return res.status(400).json({message:"invalid password"})
                }else{

                    let payload = {
                        name : buyer.name,
                        email : buyer.email,
                        id : buyer._id,
                        type : "buyer"
                    }
                let token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn : '1h'})
                    return res.status(200).json({message:"login sucessfull",success : true, token :token})
                }
                    
            }
        }
    }catch{
        console.log(err)
        return res.status(500).json({message:"Internal server error",status:false})
    }
    return res.send('buyer login sucess')
}


module.exports.register = async(req,res) => {
   try{
     let{name,email,password,cpassword,phone,address}=req.body;
    if(!name||!email||!password||!cpassword||!phone||!address){
         return res.status(400).json({message:"please fill all section",status:false})
    }else if (password !== cpassword) {
         
            return res.status(400).json({
                message:"password and confirm password are not same",
            })
        
    }else{
        let buyer = await Buyer.find({$or: [{email:email},{phone:phone}]})
        if(buyer.length > 0){
            return res.status(400).json({message: "email or phone already exist ",status:false});
        }else{ 
            let hasshedpassword = await bcrypt.hash(password,10)
            let newBuyer =await Buyer.create({
                name:name,
                email:email,
                password:hasshedpassword,
                phone:phone,
                address : address
            })
            delete newBuyer._doc.password
            return res.status(201).json({message:"buyer registration sucessfull",status:true,newBuyer})
        }
    }
    
    return res.send('buyer register sucess')
   }catch(err){
     console.error(err);
    return res.status(500).json({ message: "internal server error",status:false})
   }
}