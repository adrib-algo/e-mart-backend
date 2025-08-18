const mongoose = require('mongoose')
const Seller = require('../models/seller.model')
const bcrypt = require('bcrypt')
const jwt=require('jsonwebtoken')

module.exports.login =async (req,res) => {
    try{
        let{email,password}=req.body;
        if(!email||!password){
            return res.status(400).json({message:"please fill all section"})
        }else{
            let seller = await Seller.findOne({email:email})
            if(!seller) {
                return res.status(400).json({message:"invalid email"})
            }else{
                let isvalidpassword = await bcrypt.compare(password,seller.password)
                if(!isvalidpassword){
                    return res.status(400).json({message:"invalid password"})
                }else{
                    let payload = {
                                            name : seller.name,
                                            email : seller.email,
                                            id : seller._id,
                                            type : "seller"
                                        }
                                    let token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn : '1h'})
                    return res.status(200).json({message:"login sucessfull",token:token})
                }
            }
        }
    }catch{
        return res.status(500).json({message:"Internal server error",status:false})
    }
    return res.send('seller login sucess')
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
        let seller = await Seller.find({$or: [{email:email},{phone:phone}]})
        if(seller.length > 0){
            return res.status(400).json({message: "email or phone already exist ",status:false});
        }else{ 
            let hasshedpassword = await bcrypt.hash(password,10)
            let newSeller =await Seller.create({
                name:name,
                email:email,
                password:hasshedpassword,
                phone:phone,
                address :address
            })
            delete newSeller._doc.password
            return res.status(201).json({message:"seller registration sucessfull",status:true,newSeller})
        }
    }
    
    return res.send('seller register sucess')
   }catch(err){
     console.error(err);
    return res.status(500).json({ message: "internal server error",status:false})
   }
}