const mongoose = require("mongoose");
const {Schema} =mongoose;
let productSchema = new Schema({
    name: {
        type : String,
        required : true,
    },
    description: {
        type : String,
        required : true,
    },
    price: {
        type:String,
        required : true,
    },
    category: {
        enum : ['Grocery','Electronic','Garments','Home decor'],
        type : String,
        required : true,
    },
    brand : {
        type : String,
        required :true,
    }
})

module.exports= mongoose.model('product',productSchema)