
let Product = require('../models/product.model')

module.exports.createProduct = async (req,res) => {
try{
    let { name,price,description,category,brand,size} = req.body;
    if(!name||!price||!description||!category||!brand||!size) {
        return res.status(400).json({message : "please fill all fild",sucess:false});
    }else{
        let newProduct = await Product.create({
            name : name,
            price : price,
            description : description,
            category : category,
            brand : brand,
            size : size 
        });
         return res.status(201).json({message : "product added sucessfull",sucess:true,newProduct});

    }

}catch(error) {
     return res.status(500).json({message : "Internal server error",sucess:false});
    
 }
}

module.exports.deleteProduct = async (req,res) => {
    try {
        let id= req.params.id;
        let product = await Product.findByIdAndDelete(id);
        return res.status(200).json({message : "product deleted sucessfully",sucess:true});
    }catch (error){
        return res.status(500).json({message : "Internal server error",sucess:false});
    
    }
}

module.exports.allProduct = async (req,res) => {
try {
        let product= await Product.find()
    return res.status(200).json({message : "All product",sucess:true,product :product})
}catch(err){
    console.error(err);
    return res.status(500).json({message : "Internal server error",sucess:false});
    
}
}