const mongoose = require('mongoose')
const {Schema}= mongoose;
let sellerSchema= new Schema({
    name: {
    type : String,
    required : true,
    },
    email: {
        type : String,
        required : true,
        unique : true,
    },
    password: {
        type:String,
        required : true,
        min : 8,
    },
    phone: {
        type : String,
        required : true,
        unique : true,
    },
    address : {
        type : String,
        required : true,
    },
    product : [{
        type : Schema.Types.ObjectId,
        ref : 'product'
    }]
})

module.exports= mongoose.model('seller',sellerSchema)